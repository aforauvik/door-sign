import {Star} from "lucide-react";
import {TESTIMONIALS} from "../constants/content";

export function Testimonials() {
	return (
		<section className="py-24 bg-white">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-16">
					<h2 className="text-base font-semibold leading-7 text-zinc-950 uppercase tracking-widest">
						Loved By Remote Workers
					</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
						What our focus-first users say
					</p>
				</div>

				<div className="mx-auto max-w-5xl">
					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						{TESTIMONIALS.map((item) => (
							<div
								key={item.name}
								className="flex flex-col justify-between p-8 rounded-3xl bg-zinc-50/50 border border-zinc-200/80 hover:border-zinc-300 transition-all"
							>
								<div>
									<div className="flex gap-1 mb-4 text-amber-500">
										{[...Array(item.rating)].map((_, i) => (
											<Star key={i} className="h-4.5 w-4.5 fill-current" />
										))}
									</div>
									<p className="text-zinc-700 italic text-sm leading-relaxed">
										&ldquo;{item.quote}&rdquo;
									</p>
								</div>
								<div className="mt-6 border-t border-zinc-200/60 pt-4 flex flex-col">
									<span className="text-sm font-bold text-zinc-950">
										{item.name}
									</span>
									<span className="text-xs text-zinc-500">
										{item.role},{" "}
										<span className="font-semibold text-zinc-600">
											{item.company}
										</span>
									</span>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
