import {redirect} from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import {LoginForm} from "@/components/login-form";
import {getSessionUser} from "@/features/door-sign/actions/auth-actions";

export const dynamic = "force-dynamic";

const DEFAULT_TURNSTILE_SITE_KEY = "0x4AAAAAAGtIG-JkAw8WsV4u";

export default async function LoginPage() {
	const user = await getSessionUser();

	if (user) {
		redirect("/");
	}

	const turnstileSiteKey =
		process.env.TURNSTILE_SITE_KEY || DEFAULT_TURNSTILE_SITE_KEY;

	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-zinc-950 p-6 md:p-10 text-zinc-100">
			<Script
				src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
				strategy="afterInteractive"
			/>
			<div className="flex w-full max-w-sm flex-col gap-6">
				<Link
					href="/"
					className="flex items-center gap-2 self-center font-medium text-zinc-200"
				>
					<Image
						src="/logo-white.svg"
						alt="Knock Later Logo"
						width={50}
						height={50}
					/>
				</Link>
				<LoginForm turnstileSiteKey={turnstileSiteKey} />
			</div>
		</div>
	);
}
