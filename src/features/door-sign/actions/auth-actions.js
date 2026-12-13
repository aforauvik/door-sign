"use server";

import {cookies, headers} from "next/headers";
import {
	getSupabaseAuthClient,
	getSupabaseServerClient,
} from "@/lib/supabase/server";
import {sendOtpEmail} from "@/lib/mail/mailer";
import {verifyTurnstileToken} from "@/lib/security/turnstile";
import {
	ACCESS_TOKEN_COOKIE,
	REFRESH_TOKEN_COOKIE,
	REFRESH_TOKEN_MAX_AGE,
	getCookieOptions,
} from "@/lib/auth/session-cookies";
import {fetchDoorSignState} from "./door-sign-actions";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_REGEX = /^\d{6,8}$/;
const OTP_COOLDOWN_MS = 60 * 1000;
const TURNSTILE_LOGIN_ACTION = "login";

async function getClientIp() {
	const headerList = await headers();
	const cfIp = headerList.get("cf-connecting-ip");
	if (cfIp) return cfIp.trim();

	const forwarded = headerList.get("x-forwarded-for");
	if (forwarded) return forwarded.split(",")[0].trim();

	const realIp = headerList.get("x-real-ip");
	return realIp ? realIp.trim() : "";
}

function getCooldownStore() {
	if (!globalThis.__knockLaterOtpCooldowns) {
		globalThis.__knockLaterOtpCooldowns = new Map();
	}
	return globalThis.__knockLaterOtpCooldowns;
}

function pruneExpiredCooldowns(store, now) {
	if (store.size < 500) return;
	for (const [key, timestamp] of store.entries()) {
		if (now - timestamp >= OTP_COOLDOWN_MS) {
			store.delete(key);
		}
	}
}

function setSessionCookies(cookieStore, session) {
	cookieStore.set(
		ACCESS_TOKEN_COOKIE,
		session.access_token,
		getCookieOptions(session.expires_in),
	);
	cookieStore.set(
		REFRESH_TOKEN_COOKIE,
		session.refresh_token,
		getCookieOptions(REFRESH_TOKEN_MAX_AGE),
	);
}

export async function sendOtpAction(rawEmail, turnstileToken) {
	try {
		const remoteIp = await getClientIp();
		const turnstileCheck = await verifyTurnstileToken({
			token: turnstileToken,
			expectedAction: TURNSTILE_LOGIN_ACTION,
			remoteIp,
		});

		if (!turnstileCheck.ok) {
			return {
				success: false,
				error: "Please complete the security check and try again.",
			};
		}

		const email = String(rawEmail || "")
			.trim()
			.toLowerCase();

		if (!EMAIL_REGEX.test(email)) {
			return {
				success: false,
				error: "Please enter a valid email address.",
			};
		}

		const now = Date.now();
		const cooldownStore = getCooldownStore();
		pruneExpiredCooldowns(cooldownStore, now);

		const lastSentAt = cooldownStore.get(email);
		if (lastSentAt && now - lastSentAt < OTP_COOLDOWN_MS) {
			const retryAfterSeconds = Math.ceil(
				(OTP_COOLDOWN_MS - (now - lastSentAt)) / 1000,
			);
			return {
				success: false,
				error: `Please wait ${retryAfterSeconds}s before requesting another code.`,
				retryAfterSeconds,
			};
		}

		const supabaseAdmin = getSupabaseServerClient();
		const {data, error} = await supabaseAdmin.auth.admin.generateLink({
			type: "magiclink",
			email,
		});

		if (error) {
			console.error("sendOtpAction generateLink error:", error);
			return {
				success: false,
				error: "Unable to generate a verification code. Please try again.",
			};
		}

		const emailOtp = data?.properties?.email_otp;
		if (!emailOtp) {
			console.error("sendOtpAction missing email_otp in generateLink response");
			return {
				success: false,
				error: "Unable to generate a verification code. Please try again.",
			};
		}

		await sendOtpEmail({to: email, otp: emailOtp});
		cooldownStore.set(email, now);

		return {
			success: true,
			email,
			otpLength: emailOtp.length,
			cooldownSeconds: Math.floor(OTP_COOLDOWN_MS / 1000),
		};
	} catch (err) {
		console.error("sendOtpAction exception:", err);
		return {
			success: false,
			error: "Failed to send verification email. Please try again.",
		};
	}
}

export async function verifyOtpAction(rawEmail, rawToken) {
	try {
		const email = String(rawEmail || "")
			.trim()
			.toLowerCase();
		const token = String(rawToken || "").replace(/\s+/g, "");

		if (!EMAIL_REGEX.test(email)) {
			return {
				success: false,
				error: "Please enter a valid email address.",
			};
		}

		if (!OTP_REGEX.test(token)) {
			return {
				success: false,
				error: "Please enter the 6-digit verification code.",
			};
		}

		const supabase = await getSupabaseAuthClient();
		const {data, error} = await supabase.auth.verifyOtp({
			email,
			token,
			type: "email",
		});

		if (error) {
			console.error("verifyOtpAction error:", error);
			return {
				success: false,
				error: "Invalid or expired code. Please check the code or request a new one.",
			};
		}

		if (!data?.session || !data?.user) {
			return {
				success: false,
				error: "Authentication failed. No session returned.",
			};
		}

		// Ensure first-time users immediately have their door sign state row seeded
		await fetchDoorSignState(data.user.id);

		const cookieStore = await cookies();
		setSessionCookies(cookieStore, data.session);
		getCooldownStore().delete(email);

		const needsOnboarding =
			!data.user.user_metadata?.full_name &&
			!data.user.user_metadata?.onboarding_completed;

		return {success: true, needsOnboarding};
	} catch (err) {
		console.error("verifyOtpAction exception:", err);
		return {
			success: false,
			error: "An unexpected error occurred during verification. Please try again.",
		};
	}
}

export async function signOutAction() {
	try {
		const cookieStore = await cookies();
		cookieStore.delete(ACCESS_TOKEN_COOKIE);
		cookieStore.delete(REFRESH_TOKEN_COOKIE);
		return {success: true};
	} catch (err) {
		console.error("SignOut exception:", err);
		return {success: false, error: err.message};
	}
}

export async function updateUserProfileNameAction(rawName, options = {}) {
	try {
		const user = await getSessionUser();
		if (!user) {
			return {success: false, error: "Not authenticated."};
		}

		const skip = Boolean(options?.skip);
		const existingMetadata = user.user_metadata || {};
		const nextMetadata = {
			...existingMetadata,
			onboarding_completed: true,
		};

		let trimmedName = existingMetadata.full_name || "";
		if (!skip) {
			trimmedName = String(rawName || "")
				.replace(/[\u0000-\u001F\u007F]/g, "")
				.trim();

			if (!trimmedName) {
				return {success: false, error: "Please enter your name."};
			}

			if (trimmedName.length > 60) {
				return {
					success: false,
					error: "Name must be 60 characters or fewer.",
				};
			}

			nextMetadata.full_name = trimmedName;
		}

		const supabaseAdmin = getSupabaseServerClient();
		const {data, error} = await supabaseAdmin.auth.admin.updateUserById(
			user.id,
			{user_metadata: nextMetadata},
		);

		if (error) {
			console.error("updateUserProfileNameAction error:", error);
			return {
				success: false,
				error: "Could not save your name. Please try again.",
			};
		}

		return {
			success: true,
			user_metadata: data?.user?.user_metadata || nextMetadata,
		};
	} catch (err) {
		console.error("updateUserProfileNameAction exception:", err);
		return {
			success: false,
			error: "An unexpected error occurred. Please try again.",
		};
	}
}

export async function getSessionUser() {
	try {
		const cookieStore = await cookies();
		const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
		const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

		if (!accessToken && !refreshToken) {
			return null;
		}

		const supabase = await getSupabaseAuthClient();

		if (accessToken) {
			const {
				data: {user},
				error,
			} = await supabase.auth.getUser(accessToken);
			if (!error && user) {
				return user;
			}
		}

		if (refreshToken) {
			const {data: refreshData, error: refreshError} =
				await supabase.auth.refreshSession({
					refresh_token: refreshToken,
				});

			if (!refreshError && refreshData?.user && refreshData?.session) {
				try {
					setSessionCookies(cookieStore, refreshData.session);
				} catch {
					// Called from a Server Component where mutating cookies is not allowed
				}
				return refreshData.user;
			}
		}

		return null;
	} catch (err) {
		console.error("getSessionUser exception:", err);
		return null;
	}
}
