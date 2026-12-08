import {NextResponse} from "next/server";
import {getSupabaseAuthClient} from "@/lib/supabase/server";
import {
	ACCESS_TOKEN_COOKIE,
	REFRESH_TOKEN_COOKIE,
	REFRESH_TOKEN_MAX_AGE,
	getCookieOptions,
	isTokenExpiringSoon,
} from "@/lib/auth/session-cookies";

export async function proxy(request) {
	const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

	// Nothing to refresh if there is no refresh token
	if (!refreshToken) {
		return NextResponse.next();
	}

	// Fast path: access token is still valid and not close to expiry
	if (accessToken && !isTokenExpiringSoon(accessToken)) {
		return NextResponse.next();
	}

	try {
		const supabase = await getSupabaseAuthClient();
		const {data, error} = await supabase.auth.refreshSession({
			refresh_token: refreshToken,
		});

		if (!error && data?.session) {
			const {access_token, refresh_token, expires_in} = data.session;

			// Forward the fresh tokens to downstream Server Components on this request
			request.cookies.set(ACCESS_TOKEN_COOKIE, access_token);
			request.cookies.set(REFRESH_TOKEN_COOKIE, refresh_token);

			const response = NextResponse.next({request});

			// Persist the rotated tokens in the browser with a sliding 400-day refresh window
			response.cookies.set(
				ACCESS_TOKEN_COOKIE,
				access_token,
				getCookieOptions(expires_in),
			);
			response.cookies.set(
				REFRESH_TOKEN_COOKIE,
				refresh_token,
				getCookieOptions(REFRESH_TOKEN_MAX_AGE),
			);

			return response;
		}

		// Clear stale cookies only when Supabase explicitly rejects the refresh token
		// (avoid logging users out on transient network/5xx errors)
		if (
			error &&
			(error.status === 400 ||
				error.status === 401 ||
				error.code === "refresh_token_not_found" ||
				error.code === "refresh_token_already_used")
		) {
			request.cookies.delete(ACCESS_TOKEN_COOKIE);
			request.cookies.delete(REFRESH_TOKEN_COOKIE);

			const response = NextResponse.next({request});
			response.cookies.delete(ACCESS_TOKEN_COOKIE);
			response.cookies.delete(REFRESH_TOKEN_COOKIE);
			return response;
		}
	} catch (err) {
		console.error("[proxy] Session refresh error:", err);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/", "/login", "/signup"],
};
