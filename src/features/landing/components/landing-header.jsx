"use client";

import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {Menu, X} from "lucide-react";
import {HEADER_NAVIGATION} from "../constants/navigation";

export function LandingHeader() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
			<nav
				className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
				aria-label="Global"
			>
				<div className="flex lg:flex-1">
					<Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
						<span className="sr-only">Knock Later</span>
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
				</div>

				<div className="flex lg:hidden">
					<button
						type="button"
						className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
						onClick={() => setMobileMenuOpen(true)}
					>
						<span className="sr-only">Open main menu</span>
						<Menu className="h-6 w-6" aria-hidden="true" />
					</button>
				</div>

				<div className="hidden lg:flex lg:gap-x-8">
					{HEADER_NAVIGATION.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="text-sm font-semibold leading-6 text-zinc-600 transition-colors hover:text-zinc-950"
						>
							{item.name}
						</Link>
					))}
				</div>

				<div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-x-6">
					<Link
						href="/login"
						className="text-sm font-semibold leading-6 text-zinc-600 hover:text-zinc-950"
					>
						Log in
					</Link>
					<Link
						href="/login"
						className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-900 hover:shadow-md transition-all flex items-center"
					>
						Sign Up Free
					</Link>
				</div>
			</nav>

			{mobileMenuOpen && (
				<div className="lg:hidden">
					<div
						className="fixed inset-0 z-50 bg-zinc-800/40 backdrop-blur-sm"
						onClick={() => setMobileMenuOpen(false)}
					/>
					<div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-zinc-900/10">
						<div className="flex items-center justify-between">
							<Link
								href="/"
								className="-m-1.5 p-1.5 flex items-center gap-2"
								onClick={() => setMobileMenuOpen(false)}
							>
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
							<button
								type="button"
								className="-m-2.5 rounded-md p-2.5 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
								onClick={() => setMobileMenuOpen(false)}
							>
								<span className="sr-only">Close menu</span>
								<X className="h-6 w-6" aria-hidden="true" />
							</button>
						</div>

						<div className="mt-6 flow-root">
							<div className="-my-6 divide-y divide-zinc-200">
								<div className="space-y-2 py-6">
									{HEADER_NAVIGATION.map((item) => {
										const Icon = item.icon;
										return (
											<Link
												key={item.name}
												href={item.href}
												onClick={() => setMobileMenuOpen(false)}
												className="-mx-3 flex items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold leading-7 text-zinc-900 hover:bg-zinc-50"
											>
												<Icon className="h-5 w-5 text-zinc-500" />
												{item.name}
											</Link>
										);
									})}
								</div>
								<div className="py-6 flex flex-col gap-3">
									<Link
										href="/login"
										onClick={() => setMobileMenuOpen(false)}
										className="flex justify-center items-center rounded-lg py-2.5 text-base font-semibold leading-7 text-zinc-900 hover:bg-zinc-50 border border-zinc-200"
									>
										Log in
									</Link>
									<Link
										href="/login"
										onClick={() => setMobileMenuOpen(false)}
										className="flex justify-center items-center rounded-lg bg-zinc-950 py-2.5 text-base font-semibold leading-7 text-white shadow-sm hover:bg-zinc-900"
									>
										Sign Up Free
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</header>
	);
}
