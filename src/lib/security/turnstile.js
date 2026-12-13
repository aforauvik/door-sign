const TURNSTILE_SITEVERIFY_URL =
	"https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;
const SITEVERIFY_TIMEOUT_MS = 10_000;

function getExpectedHostnames() {
	return new Set(
		(process.env.TURNSTILE_HOSTNAMES ?? "")
			.split(",")
			.map((hostname) => hostname.trim().toLowerCase())
			.filter(Boolean),
	);
}

export async function verifyTurnstileToken({
	token,
	expectedAction,
	remoteIp,
}) {
	const secret = process.env.TURNSTILE_SECRET;
	const expectedHostnames = getExpectedHostnames();

	if (
		typeof secret !== "string" ||
		secret.length === 0 ||
		typeof token !== "string" ||
		token.length === 0 ||
		token.length > MAX_TOKEN_LENGTH ||
		expectedHostnames.size === 0
	) {
		return {ok: false, reason: "invalid_input_or_config"};
	}

	const params = new URLSearchParams({
		secret,
		response: token,
	});
	if (remoteIp) {
		params.set("remoteip", remoteIp);
	}

	let result;
	try {
		const response = await fetch(TURNSTILE_SITEVERIFY_URL, {
			method: "POST",
			headers: {"Content-Type": "application/x-www-form-urlencoded"},
			signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS),
			body: params,
		});
		if (!response.ok) {
			throw new Error(`siteverify ${response.status}`);
		}
		result = await response.json();
	} catch (err) {
		console.error("Turnstile siteverify request failed:", err?.message || err);
		return {ok: false, reason: "siteverify_error"};
	}

	const hostname = String(result?.hostname || "").toLowerCase();
	if (
		result?.success !== true ||
		result?.action !== expectedAction ||
		!expectedHostnames.has(hostname)
	) {
		console.warn("Turnstile verification rejected:", {
			success: result?.success,
			action: result?.action,
			hostname: result?.hostname,
			errorCodes: result?.["error-codes"],
		});
		return {ok: false, reason: "verification_failed"};
	}

	return {ok: true};
}
