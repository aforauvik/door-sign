export const ACCESS_TOKEN_COOKIE = "sb-access-token";
export const REFRESH_TOKEN_COOKIE = "sb-refresh-token";

// 400 days in seconds (maximum cookie lifetime allowed by modern browsers)
export const REFRESH_TOKEN_MAX_AGE = 400 * 24 * 60 * 60;

// Proactively refresh the access token when within 5 minutes of expiry
export const ACCESS_TOKEN_REFRESH_BUFFER_SECONDS = 5 * 60;

export function getCookieOptions(maxAge) {
	return {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		path: "/",
		maxAge,
	};
}

export function isTokenExpiringSoon(
	jwt,
	bufferSeconds = ACCESS_TOKEN_REFRESH_BUFFER_SECONDS,
) {
	if (!jwt || typeof jwt !== "string") {
		return true;
	}

	try {
		const parts = jwt.split(".");
		if (parts.length !== 3) {
			return true;
		}

		const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
		const padded = base64.padEnd(
			base64.length + ((4 - (base64.length % 4)) % 4),
			"=",
		);
		const payload = JSON.parse(atob(padded));

		if (typeof payload?.exp !== "number") {
			return true;
		}

		const nowSeconds = Math.floor(Date.now() / 1000);
		return payload.exp - nowSeconds <= bufferSeconds;
	} catch {
		return true;
	}
}
