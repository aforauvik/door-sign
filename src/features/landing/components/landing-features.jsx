import {CORE_FEATURES} from "../constants/content";

export function LandingFeatures() {
	return (
		<section id="features" className="py-24 bg-white">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl lg:text-center mb-16">
					<h2 className="text-base font-semibold leading-7 text-zinc-950 uppercase tracking-widest">
						Complete Control
					</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
						Everything you need to safeguard your deep work
					</p>
					<p className="mt-6 text-lg leading-8 text-zinc-600">
						A premium feature set designed specifically for remote developers,
						designers, content creators, and professional workspaces.
					</p>
				</div>

				<div className="mx-auto max-w-5xl">
					<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{CORE_FEATURES.map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.title}
									className="relative flex flex-col p-6 rounded-3xl border border-zinc-200/80 bg-zinc-50/30 hover:border-zinc-300 hover:bg-zinc-50/80 hover:shadow-sm transition-all duration-200"
								>
									<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-sm mb-5">
										<Icon className="h-5.5 w-5.5" />
									</div>
									<h3 className="text-base font-bold leading-7 text-zinc-950">
										{item.title}
									</h3>
									<p className="mt-2 flex-auto text-sm leading-6 text-zinc-600">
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
