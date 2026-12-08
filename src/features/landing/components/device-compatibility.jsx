"use client";

import Image from "next/image";
import {Lock} from "lucide-react";
import {useLiveClock} from "../hooks/use-live-clock";
import {DEVICE_HIGHLIGHTS} from "../constants/content";

export function DeviceCompatibility() {
	const {time, date} = useLiveClock();

	return (
		<div className="bg-zinc-50 border-y border-zinc-200/80 py-20">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-16">
					<h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl leading-tight">
						Works on Any Screen or Tablet
					</h2>
					<p className="mt-4 text-lg leading-8 text-zinc-600">
						Knock Later runs directly in any standard web browser or as a
						Progressive Web App. No App Store downloads required.
					</p>
				</div>

				{/* Multi-Tablet Showcase */}
				<div className="flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-8 mb-20 max-w-6xl mx-auto w-full select-none">
					{/* Android / Galaxy Tab Mockup */}
					<div className="relative w-full max-w-[400px] h-[270px] bg-[#0c0d0e] rounded-[24px] border-4 border-[#5a5d64] shadow-2xl p-4 flex items-center justify-center transition-all duration-300 hover:scale-102 overflow-hidden flex-col">
						<div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gradient-to-br from-[#1a2035] to-[#020205] border border-[#1c1d22] shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] z-10" />

						<div className="flex-1 flex flex-col h-full w-full bg-[#fff1f2] rounded-xl overflow-hidden p-4 relative select-none">
							<div className="relative z-10 flex justify-between items-center border-b border-zinc-200/50 pb-1.5 mb-2">
								<div className="flex items-center gap-1.5">
									<Image
										src="/logo-black.svg"
										alt="Knock Later Logo"
										width={16}
										height={16}
										className="h-4 w-4 rounded-md"
									/>
									<span className="text-[10px] font-bold text-zinc-900 tracking-wide">
										Knock Later
									</span>
								</div>
								<div className="text-right leading-tight">
									<span className="text-[8px] font-medium text-zinc-500 block">
										{date || "Friday, Jul 10"}
									</span>
									<span className="text-[10px] font-bold text-zinc-900 block -mt-0.5">
										{time || "7:14 PM"}
									</span>
								</div>
							</div>

							<div className="relative z-10 flex-1 flex flex-col justify-center items-start">
								<div className="relative mb-2 h-3.5 w-3.5">
									<span className="absolute inset-0 rounded-full animate-ping bg-rose-600 opacity-75" />
									<span className="relative block h-3.5 w-3.5 rounded-full bg-rose-600" />
								</div>

								<h3 className="text-xl font-extrabold tracking-tight leading-tight text-rose-600">
									Live Streaming
								</h3>
								<p className="text-xs font-medium text-zinc-700 mt-1 max-w-[200px]">
									Please keep noise to a minimum.
								</p>
							</div>

							<div className="relative z-10 pt-1.5 border-t border-zinc-200/50 flex items-center justify-between">
								<div className="flex items-center gap-1 px-2 py-0.5 rounded border border-zinc-200 bg-white text-[8px] font-semibold text-zinc-500 shadow-xs">
									<Lock className="h-2 w-2 text-zinc-400" />
									<span>Settings Panel</span>
								</div>
							</div>
						</div>
					</div>

					{/* iPad Mockup */}
					<div className="relative w-full max-w-[400px] h-[285px] bg-zinc-950 rounded-[28px] border-[14px] border-zinc-800 shadow-2xl overflow-hidden flex flex-col transition-all duration-300 hover:scale-102">
						<div className="flex-1 flex flex-col p-5 bg-[#fff1f2] select-none relative">
							<div className="relative z-10 flex justify-between items-center border-b border-zinc-200/50 pb-2 mb-3.5">
								<div className="flex items-center gap-1.5">
									<Image
										src="/logo-black.svg"
										alt="Knock Later Logo"
										width={18}
										height={18}
										className="h-4.5 w-4.5 rounded-md"
									/>
									<span className="text-xs font-bold text-zinc-900 tracking-wide">
										Knock Later
									</span>
								</div>
								<div className="text-right leading-tight">
									<span className="text-[8px] font-medium text-zinc-500 block">
										{date || "Friday, Jul 10"}
									</span>
									<span className="text-xs font-bold text-zinc-900 block -mt-0.5">
										{time || "7:14 PM"}
									</span>
								</div>
							</div>

							<div className="relative z-10 flex-1 flex flex-col justify-center items-start">
								<div className="relative mb-2.5 h-4 w-4">
									<span className="absolute inset-0 rounded-full animate-ping bg-rose-600 opacity-75" />
									<span className="relative block h-4 w-4 rounded-full bg-rose-600" />
								</div>

								<h3 className="text-2xl font-extrabold tracking-tight leading-tight text-rose-600">
									In a Meeting
								</h3>
								<p className="text-xs font-medium text-zinc-800 mt-1.5 max-w-[260px]">
									Please do not disturb unless urgent.
								</p>
								<p className="text-[10px] mt-4 border-t border-b border-red-700 px-1 py-0.5 inline-block text-zinc-800">
									Available After:{" "}
									<span className="font-bold text-red-600">6:00 PM</span>
								</p>
							</div>

							<div className="relative z-10 pt-2 border-t border-zinc-200/50 flex items-center justify-between">
								<div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-zinc-200 bg-white text-[8px] font-semibold text-zinc-500 shadow-xs">
									<Lock className="h-2 w-2 text-zinc-400" />
									<span>Settings Panel</span>
								</div>
							</div>
						</div>
					</div>

					{/* Kindle Fire Tablet Mockup */}
					<div className="relative w-full max-w-[400px] h-[250px] bg-[#121212] rounded-[28px] shadow-2xl pl-9 pr-5 py-5 flex items-center justify-center transition-all duration-300 hover:scale-102 overflow-hidden flex-col border border-white/5">
						<div className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-950 border border-[#2d2d2d] shadow-[inset_0_0_2px_rgba(0,0,0,0.8)]" />

						<div className="flex-1 flex flex-col h-full w-full bg-[#f0fdf4] rounded-[4px] shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] overflow-hidden p-4 relative select-none">
							<div className="relative z-10 flex justify-between items-center border-b border-zinc-200/50 pb-1.5 mb-2">
								<div className="flex items-center gap-1">
									<Image
										src="/logo-black.svg"
										alt="Knock Later Logo"
										width={16}
										height={16}
										className="h-4 w-4 rounded-md"
									/>
									<span className="text-[10px] font-bold text-zinc-900 tracking-wide">
										Knock Later
									</span>
								</div>
								<div className="text-right leading-tight">
									<span className="text-[8px] font-medium text-zinc-500 block">
										{date || "Friday, Jul 10"}
									</span>
									<span className="text-[10px] font-bold text-zinc-900 block -mt-0.5">
										{time || "7:14 PM"}
									</span>
								</div>
							</div>

							<div className="relative z-10 flex-1 flex flex-col justify-center items-start">
								<div className="relative mb-2 h-3.5 w-3.5">
									<span className="absolute inset-0 rounded-full animate-ping bg-emerald-500 opacity-75" />
									<span className="relative block h-3.5 w-3.5 rounded-full bg-emerald-500" />
								</div>

								<h3 className="text-xl font-extrabold tracking-tight leading-tight text-emerald-600">
									Available
								</h3>
								<p className="text-xs font-medium text-zinc-700 mt-1 max-w-[200px]">
									Please knock before entering.
								</p>
							</div>

							<div className="relative z-10 pt-1.5 border-t border-zinc-200/50 flex items-center justify-between">
								<div className="flex items-center gap-1 px-2 py-0.5 rounded border border-zinc-200 bg-white text-[8px] font-semibold text-zinc-500 shadow-xs">
									<Lock className="h-2 w-2 text-zinc-400" />
									<span>Settings Panel</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Device Highlight Cards */}
				<div className="mx-auto max-w-5xl">
					<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{DEVICE_HIGHLIGHTS.map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.title}
									className="relative flex flex-col p-6 rounded-3xl border border-zinc-200/80 bg-white hover:border-zinc-300 hover:bg-zinc-50/50 hover:shadow-xs transition-all duration-200"
								>
									<div className="flex h-11 w-11 items-center justify-center rounded-xl text-zinc-950 border border-zinc-300/60 bg-zinc-100/60 mb-5">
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
		</div>
	);
}
