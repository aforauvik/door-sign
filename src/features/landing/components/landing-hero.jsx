import Link from "next/link";

export function LandingHero() {
	return (
		<div className="relative isolate pt-14 bg-white overflow-hidden">
			<div
				className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
				aria-hidden="true"
			>
				<div
					className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-zinc-200 to-zinc-300 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
					style={{
						clipPath:
							"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
					}}
				/>
			</div>

			<div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
				<div className="mx-auto max-w-3xl text-center">
					<div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-300/60 px-3.5 py-1 text-xs font-semibold leading-5 text-zinc-800 mb-6">
						<span>Stop Walk-In Interruptions Instantly</span>
					</div>

					<h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl leading-[1.1] md:leading-[1.15]">
						Turn Any Spare Tablet into an{" "}
						<span className="text-zinc-950">Office Door Sign</span>
					</h1>

					<p className="mt-6 text-lg leading-8 text-zinc-600 max-w-2xl mx-auto">
						Mount any old iPad, Kindle, or Android tablet outside your office
						door. Establish clear, visual work boundaries for family or
						coworkers.
					</p>

					<div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6">
						<Link
							href="/login"
							className="rounded-full bg-zinc-950 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-zinc-900 hover:shadow-lg transition-all flex items-center"
						>
							Get Started for Free
						</Link>
						<Link
							href="/#demo"
							className="rounded-full border border-zinc-300 hover:border-zinc-400 bg-white px-6 py-3 text-base font-semibold text-zinc-700 hover:text-zinc-900 transition-all flex items-center gap-1"
						>
							Try Simulator
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
