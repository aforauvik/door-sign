import Link from "next/link";
import Image from "next/image";
import {FOOTER_NAVIGATION} from "../constants/navigation";

export function LandingFooter() {
	return (
		<footer className="bg-zinc-50 border-t border-zinc-200">
			<div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
				<div className="flex justify-center flex-wrap gap-x-6 gap-y-2 md:order-2">
					{FOOTER_NAVIGATION.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
						>
							{item.name}
						</Link>
					))}
				</div>
				<div className="mt-8 md:order-1 md:mt-0 flex flex-col items-center md:items-start gap-4">
					<Link href="/" className="flex items-center gap-2">
						<Image
							src="/logo-black.svg"
							alt="Knock Later Logo"
							width={32}
							height={32}
							className="h-8 w-8"
						/>
						<span className="text-base font-bold tracking-tight text-zinc-950">
							Knock Later
						</span>
					</Link>
					<p className="text-center text-xs leading-5 text-zinc-500 md:text-left">
						&copy; {new Date().getFullYear()} Knock Later. All rights reserved.
						Built to protect deep work flows and creative spaces.
					</p>
				</div>
			</div>
		</footer>
	);
}
