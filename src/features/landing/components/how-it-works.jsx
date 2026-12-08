import {ONBOARDING_STEPS} from "../constants/content";

export function HowItWorks() {
	return (
		<section
			id="how-it-works"
			className="py-24 bg-zinc-50 border-b border-zinc-200"
		>
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-16">
					<h2 className="text-base font-semibold leading-7 text-zinc-950 uppercase tracking-widest">
						Simple Setup
					</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
						Up and running in three simple steps
					</p>
					<p className="mt-4 text-lg leading-8 text-zinc-600">
						No complicated hardware, no app store installs, and no local network
						configurations. Works completely via secure cloud endpoints.
					</p>
				</div>

				<div className="mx-auto max-w-5xl">
					<div className="grid grid-cols-1 gap-12 md:grid-cols-3 relative">
						<div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-200" />

						{ONBOARDING_STEPS.map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.step}
									className="relative z-10 flex flex-col items-center text-center px-4"
								>
									<div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-zinc-200 shadow-md shadow-zinc-100 text-zinc-950 mb-6">
										<Icon className="h-7 w-7" />
										<span className="absolute -top-3.5 -right-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 border border-zinc-300 text-xs font-bold text-zinc-800">
											{item.step}
										</span>
									</div>
									<h3 className="text-lg font-bold text-zinc-950 mb-2">
										{item.title}
									</h3>
									<p className="text-sm leading-6 text-zinc-600">
										{item.description}
									</p>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
