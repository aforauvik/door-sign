"use client";

import {useState, useEffect, useRef} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {TurnstileWidget} from "@/components/turnstile-widget";
import {
	sendOtpAction,
	verifyOtpAction,
	updateUserProfileNameAction,
} from "@/features/door-sign/actions/auth-actions";
import {
	IconArrowLeft,
	IconLoader2,
	IconMail,
	IconUser,
} from "@tabler/icons-react";

const DEFAULT_OTP_LENGTH = 6;
const DEFAULT_COOLDOWN_SECONDS = 60;

export function LoginForm({className, turnstileSiteKey, ...props}) {
	const router = useRouter();
	const [step, setStep] = useState("email"); // "email" | "otp" | "name"
	const [email, setEmail] = useState("");
	const [fullName, setFullName] = useState("");
	const [otpLength, setOtpLength] = useState(DEFAULT_OTP_LENGTH);
	const [otpDigits, setOtpDigits] = useState(() =>
		Array(DEFAULT_OTP_LENGTH).fill(""),
	);
	const [turnstileToken, setTurnstileToken] = useState("");
	const [loading, setLoading] = useState(false);
	const [resending, setResending] = useState(false);
	const [skipping, setSkipping] = useState(false);
	const [cooldown, setCooldown] = useState(0);
	const [error, setError] = useState("");
	const [notice, setNotice] = useState("");

	const inputRefs = useRef([]);
	const verifyingRef = useRef(false);
	const turnstileRef = useRef(null);

	useEffect(() => {
		if (cooldown <= 0) return;
		const timer = setInterval(() => {
			setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
		}, 1000);
		return () => clearInterval(timer);
	}, [cooldown]);

	useEffect(() => {
		if (step === "otp") {
			inputRefs.current[0]?.focus();
		}
	}, [step]);

	const resetTurnstile = () => {
		setTurnstileToken("");
		turnstileRef.current?.reset();
	};

	const handleSendOtp = async (e) => {
		e.preventDefault();
		const trimmedEmail = email.trim().toLowerCase();
		if (!trimmedEmail) {
			setError("Please enter your email address.");
			return;
		}
		if (!turnstileToken) {
			setError("Please wait for the security check to complete.");
			return;
		}

		setLoading(true);
		setError("");
		setNotice("");

		try {
			const res = await sendOtpAction(trimmedEmail, turnstileToken);
			if (res.success) {
				const length = res.otpLength || DEFAULT_OTP_LENGTH;
				setEmail(res.email || trimmedEmail);
				setOtpLength(length);
				setOtpDigits(Array(length).fill(""));
				setCooldown(res.cooldownSeconds || DEFAULT_COOLDOWN_SECONDS);
				setStep("otp");
			} else {
				setError(res.error || "Failed to send login code.");
				if (res.retryAfterSeconds) {
					setCooldown(res.retryAfterSeconds);
				}
			}
		} catch {
			setError("An unexpected error occurred. Please try again.");
		} finally {
			// Turnstile tokens are single-use; always reset after an attempt
			resetTurnstile();
			setLoading(false);
		}
	};

	const submitOtpCode = async (code) => {
		if (verifyingRef.current) return;
		if (code.length !== otpLength) {
			setError(`Please enter all ${otpLength} digits.`);
			return;
		}

		verifyingRef.current = true;
		setLoading(true);
		setError("");
		setNotice("");

		try {
			const res = await verifyOtpAction(email, code);
			if (res.success) {
				if (res.needsOnboarding) {
					setStep("name");
					setLoading(false);
				} else {
					router.replace("/");
					router.refresh();
				}
			} else {
				verifyingRef.current = false;
				setError(res.error || "Invalid or expired code.");
				setLoading(false);
			}
		} catch {
			verifyingRef.current = false;
			setError("An unexpected error occurred during verification.");
			setLoading(false);
		}
	};

	const handleVerifySubmit = async (e) => {
		e.preventDefault();
		await submitOtpCode(otpDigits.join(""));
	};

	const handleSaveName = async (e) => {
		e.preventDefault();
		const trimmedName = fullName.trim();
		if (!trimmedName) {
			setError("Please enter your name.");
			return;
		}

		setLoading(true);
		setError("");

		try {
			const res = await updateUserProfileNameAction(trimmedName);
			if (res.success) {
				router.replace("/");
				router.refresh();
			} else {
				setError(res.error || "Could not save your name. Please try again.");
				setLoading(false);
			}
		} catch {
			setError("An unexpected error occurred. Please try again.");
			setLoading(false);
		}
	};

	const handleSkipName = async () => {
		if (loading || skipping) return;

		setSkipping(true);
		setError("");

		try {
			const res = await updateUserProfileNameAction("", {skip: true});
			if (res.success) {
				router.replace("/");
				router.refresh();
			} else {
				setError(res.error || "Something went wrong. Please try again.");
				setSkipping(false);
			}
		} catch {
			setError("An unexpected error occurred. Please try again.");
			setSkipping(false);
		}
	};

	const handleResendOtp = async () => {
		if (cooldown > 0 || resending || loading) return;
		if (!turnstileToken) {
			setError("Please complete the security check before resending.");
			return;
		}

		setResending(true);
		setError("");
		setNotice("");

		try {
			const res = await sendOtpAction(email, turnstileToken);
			if (res.success) {
				const length = res.otpLength || otpLength;
				setOtpLength(length);
				setOtpDigits(Array(length).fill(""));
				setCooldown(res.cooldownSeconds || DEFAULT_COOLDOWN_SECONDS);
				setNotice("A new verification code has been sent to your email.");
				inputRefs.current[0]?.focus();
			} else {
				setError(res.error || "Failed to resend code.");
				if (res.retryAfterSeconds) {
					setCooldown(res.retryAfterSeconds);
				}
			}
		} catch {
			setError("Failed to resend code. Please try again.");
		} finally {
			resetTurnstile();
			setResending(false);
		}
	};

	const handleDigitChange = (index, rawValue) => {
		const digitsOnly = rawValue.replace(/\D/g, "");
		setError("");

		if (!digitsOnly) {
			const next = [...otpDigits];
			next[index] = "";
			setOtpDigits(next);
			return;
		}

		if (digitsOnly.length > 1) {
			const next = [...otpDigits];
			for (let i = 0; i < digitsOnly.length && index + i < otpLength; i++) {
				next[index + i] = digitsOnly[i];
			}
			setOtpDigits(next);

			const nextFocusIndex = Math.min(index + digitsOnly.length, otpLength - 1);
			inputRefs.current[nextFocusIndex]?.focus();

			const fullCode = next.join("");
			if (fullCode.length === otpLength && !next.includes("")) {
				submitOtpCode(fullCode);
			}
			return;
		}

		const next = [...otpDigits];
		next[index] = digitsOnly;
		setOtpDigits(next);

		if (index < otpLength - 1) {
			inputRefs.current[index + 1]?.focus();
		} else {
			const fullCode = next.join("");
			if (fullCode.length === otpLength && !next.includes("")) {
				submitOtpCode(fullCode);
			}
		}
	};

	const handleDigitKeyDown = (index, e) => {
		if (e.key === "Backspace") {
			if (otpDigits[index]) {
				const next = [...otpDigits];
				next[index] = "";
				setOtpDigits(next);
			} else if (index > 0) {
				const next = [...otpDigits];
				next[index - 1] = "";
				setOtpDigits(next);
				inputRefs.current[index - 1]?.focus();
			}
		} else if (e.key === "ArrowLeft" && index > 0) {
			inputRefs.current[index - 1]?.focus();
		} else if (e.key === "ArrowRight" && index < otpLength - 1) {
			inputRefs.current[index + 1]?.focus();
		}
	};

	const handleOtpPaste = (e) => {
		e.preventDefault();
		const pasted = e.clipboardData
			.getData("text")
			.replace(/\D/g, "")
			.slice(0, otpLength);

		if (!pasted) return;

		const next = Array(otpLength).fill("");
		for (let i = 0; i < pasted.length; i++) {
			next[i] = pasted[i];
		}
		setOtpDigits(next);
		setError("");

		const focusIndex = Math.min(pasted.length, otpLength - 1);
		inputRefs.current[focusIndex]?.focus();

		if (pasted.length === otpLength) {
			submitOtpCode(pasted);
		}
	};

	const handleBackToEmail = () => {
		setStep("email");
		setOtpDigits(Array(otpLength).fill(""));
		setError("");
		setNotice("");
		resetTurnstile();
	};

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card className="border-zinc-800 bg-zinc-950 text-zinc-100">
				<CardHeader className="text-center">
					<CardTitle className="text-xl font-bold text-zinc-200">
						{step === "email"
							? "Welcome Back"
							: step === "otp"
								? "Check Your Email"
								: "What Should We Call You?"}
					</CardTitle>
					<CardDescription className="text-zinc-400">
						{step === "email" ? (
							"Sign in to avoid awkward pauses and interruptions!"
						) : step === "otp" ? (
							<>
								Enter the {otpLength}-digit code sent to{" "}
								<span className="text-zinc-200 font-medium">{email}</span>
							</>
						) : (
							"Add your name to personalize your dashboard greeting. You can skip this or change it anytime."
						)}
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-4">
					{error && (
						<div
							role="alert"
							className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 text-center font-medium animate-fadeIn"
						>
							{error}
						</div>
					)}

					{notice && (
						<div
							role="status"
							className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 text-center font-medium animate-fadeIn"
						>
							{notice}
						</div>
					)}

					{step === "email" && (
						<form onSubmit={handleSendOtp} className="flex flex-col gap-4">
							<div className="flex flex-col gap-2">
								<Label
									htmlFor="login-email"
									className="text-xs font-medium text-zinc-300"
								>
									Email address
								</Label>
								<Input
									id="login-email"
									type="email"
									placeholder="you@company.com"
									autoComplete="email"
									autoFocus
									required
									disabled={loading}
									value={email}
									onChange={(e) => {
										setEmail(e.target.value);
										if (error) setError("");
									}}
									className="h-10 bg-zinc-900/80 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:border-zinc-600 focus-visible:ring-zinc-700/40"
								/>
							</div>

							<Button
								type="submit"
								disabled={loading || !email.trim() || !turnstileToken}
								className="w-full h-[40px] bg-white hover:bg-zinc-200 text-zinc-950 font-medium rounded-[8px] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm text-[14px]"
							>
								{loading ? (
									<>
										<IconLoader2 className="h-4 w-4 animate-spin" />
										<span>Sending code...</span>
									</>
								) : (
									<>
										<IconMail className="h-4 w-4" />
										<span>Continue with Email</span>
									</>
								)}
							</Button>
						</form>
					)}

					{step === "otp" && (
						<form onSubmit={handleVerifySubmit} className="flex flex-col gap-4">
							<div className="flex flex-col gap-2">
								<Label
									htmlFor="otp-digit-0"
									className="text-xs font-medium text-zinc-300 text-center"
								>
									Verification code
								</Label>
								<div
									className="flex items-center justify-center gap-2"
									onPaste={handleOtpPaste}
								>
									{otpDigits.map((digit, index) => (
										<input
											key={index}
											id={`otp-digit-${index}`}
											ref={(el) => {
												inputRefs.current[index] = el;
											}}
											type="text"
											inputMode="numeric"
											autoComplete={index === 0 ? "one-time-code" : "off"}
											maxLength={otpLength}
											aria-label={`Digit ${index + 1} of ${otpLength}`}
											disabled={loading}
											value={digit}
											onChange={(e) => handleDigitChange(index, e.target.value)}
											onKeyDown={(e) => handleDigitKeyDown(index, e)}
											className="h-12 w-11 rounded-lg border border-zinc-800 bg-zinc-900/80 text-center font-mono text-lg font-semibold text-zinc-100 outline-none transition-colors focus:border-zinc-400 focus:ring-2 focus:ring-zinc-600/40 disabled:opacity-50"
										/>
									))}
								</div>
							</div>

							<Button
								type="submit"
								disabled={loading || otpDigits.join("").length !== otpLength}
								className="w-full h-[40px] bg-white hover:bg-zinc-200 text-zinc-950 font-medium rounded-[8px] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm text-[14px]"
							>
								{loading ? (
									<>
										<IconLoader2 className="h-4 w-4 animate-spin" />
										<span>Verifying...</span>
									</>
								) : (
									<span>Verify &amp; Sign In</span>
								)}
							</Button>

							<div className="flex items-center justify-between text-xs pt-1">
								<button
									type="button"
									onClick={handleBackToEmail}
									disabled={loading}
									className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
								>
									<IconArrowLeft className="h-3.5 w-3.5" />
									<span>Change email</span>
								</button>

								<button
									type="button"
									onClick={handleResendOtp}
									disabled={
										cooldown > 0 || resending || loading || !turnstileToken
									}
									className="text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:text-zinc-500 disabled:cursor-not-allowed font-medium"
								>
									{resending
										? "Sending..."
										: cooldown > 0
											? `Resend in ${cooldown}s`
											: "Resend code"}
								</button>
							</div>
						</form>
					)}

					{step === "name" && (
						<form onSubmit={handleSaveName} className="flex flex-col gap-4">
							<div className="flex flex-col gap-2">
								<Label
									htmlFor="onboarding-name"
									className="text-xs font-medium text-zinc-300"
								>
									Your name
								</Label>
								<Input
									id="onboarding-name"
									type="text"
									placeholder="e.g. Alex"
									autoComplete="name"
									autoFocus
									maxLength={60}
									disabled={loading || skipping}
									value={fullName}
									onChange={(e) => {
										setFullName(e.target.value);
										if (error) setError("");
									}}
									className="h-10 bg-zinc-900/80 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:border-zinc-600 focus-visible:ring-zinc-700/40"
								/>
							</div>

							<Button
								type="submit"
								disabled={loading || skipping || !fullName.trim()}
								className="w-full h-[40px] bg-white hover:bg-zinc-200 text-zinc-950 font-medium rounded-[8px] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm text-[14px]"
							>
								{loading ? (
									<>
										<IconLoader2 className="h-4 w-4 animate-spin" />
										<span>Saving...</span>
									</>
								) : (
									<>
										<IconUser className="h-4 w-4" />
										<span>Save &amp; Continue</span>
									</>
								)}
							</Button>

							<button
								type="button"
								onClick={handleSkipName}
								disabled={loading || skipping}
								className="w-full text-center text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer py-1 disabled:opacity-50"
							>
								{skipping ? "Skipping..." : "Skip for now"}
							</button>
						</form>
					)}

					{step !== "name" && (
						<>
							<TurnstileWidget
								ref={turnstileRef}
								siteKey={turnstileSiteKey}
								action="login"
								theme="dark"
								onToken={(token) => {
									setTurnstileToken(token);
									if (token) setError("");
								}}
								onExpire={() => setTurnstileToken("")}
								onError={() => {
									setTurnstileToken("");
									setError(
										"Security check failed to load. Please refresh and try again.",
									);
								}}
							/>

							<div className="text-center text-xs text-zinc-500 mt-4">
								{step === "email"
									? "New here? No signup needed — we'll create your account automatically."
									: "Didn't receive the email? Check your spam folder or resend."}
							</div>

							<div className="text-center text-[11px] text-zinc-500 mt-3 leading-normal px-2">
								By signing in, you agree to our{" "}
								<Link
									href="/terms"
									className="underline hover:text-zinc-300 transition-colors"
								>
									Terms of Service
								</Link>{" "}
								and{" "}
								<Link
									href="/privacy"
									className="underline hover:text-zinc-300 transition-colors"
								>
									Privacy Policy
								</Link>
								.
							</div>
						</>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
