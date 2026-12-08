"use client";

import {useState} from "react";
import Image from "next/image";
import {
	MinusCircle,
	Lock,
	Tablet,
	MoreHorizontal,
	Plus,
	DoorClosed,
	Laptop,
} from "lucide-react";
import {cn} from "@/lib/utils";
import {DEMO_PRESETS} from "../constants/content";
import {useLiveClock} from "../hooks/use-live-clock";

export function InteractiveDemo() {
	const [presets, setPresets] = useState(DEMO_PRESETS);
	const [activePresetId, setActivePresetId] = useState("meeting");
	const {time, date} = useLiveClock();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [newLabel, setNewLabel] = useState("");
	const [newSubtext, setNewSubtext] = useState("");

	const closeModal = () => {
		setIsModalOpen(false);
		setNewLabel("");
		setNewSubtext("");
	};

	const handleCreatePreset = () => {
		if (!newLabel.trim()) return;

		const id = `custom-${Date.now()}`;
		const customPreset = {
			id,
			label: newLabel.trim(),
			badgeText: newLabel.trim(),
			subtext: newSubtext.trim() || "Custom status in progress.",
			colorClass: "bg-rose-500",
			borderClass: "border-rose-500/30",
			glowClass: "shadow-rose-500/20",
			textClass: "text-rose-600",
			icon: MinusCircle,
			gradient: "from-rose-50 to-white",
			activeBg: "bg-emerald-50/30",
			activeBorder: "border-emerald-500",
			activeText: "text-emerald-600",
			activeIconBg: "bg-emerald-100 text-emerald-600",
			activeDot: "bg-emerald-500",
			activeDotWrapper: "border-emerald-200 bg-emerald-50 text-emerald-600",
			bgClass: "bg-[#fff1f2]",
			circleColor: "bg-rose-600",
			titleColor: "text-rose-600",
		};

		setPresets((prev) => [...prev, customPreset]);
		setActivePresetId(id);
		closeModal();
	};

	const activePreset =
		presets.find((p) => p.id === activePresetId) || presets[0];

	return (
		<section id="demo" className="py-24 bg-zinc-50 border-y border-zinc-200">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-16">
					<h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
						Try App Simulator
					</h2>
					<p className="mt-4 text-lg leading-8 text-zinc-600">
						Click a status on the remote controller (left) to instantly update
						the tablet display outside your office door (right).
					</p>
				</div>

				<div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
					{/* Status Presets Panel */}
					<div className="lg:col-span-7 flex flex-col lg:border-r lg:border-zinc-200 lg:pr-12">
						<div className="text-xs font-semibold text-zinc-400 mb-3 flex items-center gap-1.5 uppercase tracking-wider">
							<Laptop className="h-4.5 w-4.5 text-zinc-950" />
							Knock Later Web App
						</div>

						<div className="w-full bg-white border border-zinc-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col relative">
							{/* Browser Header */}
							<div className="flex items-center px-4 py-3 bg-zinc-100 border-b border-zinc-200 select-none">
								<div className="flex items-center gap-1.5">
									<div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
									<div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
									<div className="h-3 w-3 rounded-full bg-[#27c93f]" />
								</div>
							</div>

							{/* Browser Viewport Content */}
							<div className="p-6 bg-zinc-50/30 flex-1 flex flex-col">
								<div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-6">
									<div className="flex items-center gap-3">
										<DoorClosed className="h-6 w-6 text-zinc-800" />
										<h3 className="text-base font-bold text-zinc-800 tracking-tight">
											Status Presets
										</h3>
									</div>
									<button
										type="button"
										disabled={presets.length >= 4}
										onClick={() => setIsModalOpen(true)}
										className={cn(
											"flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg shadow-sm border transition-colors select-none",
											presets.length >= 4
												? "bg-zinc-50 border-zinc-200 text-zinc-400 cursor-not-allowed opacity-60"
												: "text-zinc-800 bg-white border-zinc-200 hover:bg-zinc-50 cursor-pointer",
										)}
									>
										<Plus className="h-3.5 w-3.5" />
										Add Preset
									</button>
								</div>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									{presets.map((preset) => {
										const PresetIcon = preset.icon;
										const isActive = preset.id === activePresetId;
										return (
											<button
												type="button"
												key={preset.id}
												onClick={() => setActivePresetId(preset.id)}
												className={cn(
													"group flex flex-col items-start p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative min-h-[170px] justify-between",
													isActive
														? `${preset.activeBg} ${preset.activeBorder} shadow-sm`
														: "bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-sm",
												)}
											>
												<div className="w-full flex items-center justify-between mb-4">
													<div
														className={cn(
															"h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
															isActive
																? preset.activeIconBg
																: "bg-zinc-100 text-zinc-500 group-hover:bg-zinc-200/50",
														)}
													>
														<PresetIcon className="h-5 w-5" />
													</div>

													<div
														className={cn(
															"h-6 w-6 rounded-full border flex items-center justify-center transition-colors",
															isActive
																? preset.activeDotWrapper
																: "border-zinc-200 bg-white text-zinc-400 hover:text-zinc-600",
														)}
													>
														<MoreHorizontal className="h-3.5 w-3.5" />
													</div>
												</div>

												<div className="w-full mt-auto">
													{isActive && (
														<div className="flex items-center gap-1.5 mb-1.5">
															<span
																className={cn(
																	"h-1.5 w-1.5 rounded-full animate-pulse",
																	preset.activeDot,
																)}
															/>
															<span
																className={cn(
																	"text-[10px] font-bold uppercase tracking-wider",
																	preset.activeText,
																)}
															>
																Active
															</span>
														</div>
													)}
													<h4 className="text-sm font-bold text-zinc-900 transition-colors">
														{preset.label}
													</h4>
													<p className="mt-1 text-xs text-zinc-500 leading-normal line-clamp-2">
														{preset.subtext}
													</p>
												</div>
											</button>
										);
									})}

									{presets.length < 4 && (
										<button
											type="button"
											onClick={() => setIsModalOpen(true)}
											className="group flex flex-col items-center justify-center p-5 rounded-2xl border border-dashed border-zinc-200 text-center transition-all duration-200 cursor-pointer relative min-h-[170px] bg-zinc-50/10 hover:bg-zinc-50 hover:border-zinc-300 hover:shadow-xs select-none"
										>
											<div className="h-10 w-10 rounded-xl bg-zinc-100/80 text-zinc-500 group-hover:bg-zinc-200/60 flex items-center justify-center mb-3 transition-colors">
												<Plus className="h-5 w-5 animate-pulse" />
											</div>
											<h4 className="text-sm font-bold text-zinc-700">
												Add Custom Preset
											</h4>
											<p className="mt-1 text-xs text-zinc-400 max-w-[170px] leading-normal">
												Click to configure and add a custom status card
											</p>
										</button>
									)}
								</div>
							</div>

							{/* Add Preset Modal Overlay */}
							{isModalOpen && (
								<div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-20 animate-in fade-in duration-200">
									<div className="bg-white border border-zinc-200 rounded-2xl shadow-xl w-full max-w-sm p-5">
										<h4 className="text-sm font-bold text-zinc-800 mb-4">
											Create Status Preset
										</h4>

										<div className="space-y-3.5">
											<div>
												<label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">
													Status Name
												</label>
												<input
													type="text"
													placeholder="e.g. Studying, Focus Time"
													value={newLabel}
													onChange={(e) => setNewLabel(e.target.value)}
													className="w-full text-xs border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:border-zinc-400 bg-white text-zinc-800"
													maxLength={20}
												/>
											</div>

											<div>
												<label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">
													Description
												</label>
												<input
													type="text"
													placeholder="e.g. Please do not disturb"
													value={newSubtext}
													onChange={(e) => setNewSubtext(e.target.value)}
													className="w-full text-xs border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:border-zinc-400 bg-white text-zinc-800"
													maxLength={50}
												/>
											</div>
										</div>

										<div className="flex items-center justify-end gap-2 mt-5 pt-3 border-t border-zinc-100">
											<button
												type="button"
												onClick={closeModal}
												className="px-3 py-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-lg cursor-pointer"
											>
												Cancel
											</button>
											<button
												type="button"
												onClick={handleCreatePreset}
												className="px-3 py-1.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-zinc-800 rounded-lg shadow-sm cursor-pointer"
											>
												Create Preset
											</button>
										</div>
									</div>
								</div>
							)}
						</div>
					</div>

					{/* Door Display (Tablet) */}
					<div className="lg:col-span-5 flex flex-col items-start">
						<div className="text-xs font-semibold text-zinc-400 mb-3 flex items-center gap-1.5 uppercase tracking-wider">
							<Tablet className="h-4.5 w-4.5 text-emerald-600" />
							Wall-Mounted Tablet Display
						</div>

						<div className="relative w-full max-w-[430px] h-[310px] bg-zinc-950 rounded-[28px] border-[16px] border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
							<div
								className={cn(
									"flex-1 flex flex-col p-6 transition-all duration-500 select-none relative",
									activePreset.bgClass,
								)}
							>
								<div className="relative z-10 flex justify-between items-center border-b border-zinc-200/50 pb-2 mb-4">
									<div className="flex items-center gap-1.5">
										<Image
											src="/logo-black.svg"
											alt="Knock Later Logo"
											width={20}
											height={20}
											className="h-5 w-5 rounded-md"
										/>
										<span className="text-xs font-bold text-zinc-900 tracking-wide">
											Knock Later
										</span>
									</div>
									<div className="text-right leading-tight">
										<span className="text-[9px] font-medium text-zinc-500 block">
											{date || "Friday, Jul 10"}
										</span>
										<span className="text-xs font-bold text-zinc-900 block -mt-0.5">
											{time || "7:14 PM"}
										</span>
									</div>
								</div>

								<div className="relative z-10 flex-1 flex flex-col justify-center items-start">
									<div className="relative mb-3 h-4.5 w-4.5">
										<span
											className={cn(
												"absolute inset-0 rounded-full animate-ping opacity-75",
												activePreset.circleColor,
											)}
										/>
										<span
											className={cn(
												"relative block h-4.5 w-4.5 rounded-full",
												activePreset.circleColor,
											)}
										/>
									</div>

									<h3
										className={cn(
											"text-3xl font-extrabold tracking-tight leading-tight",
											activePreset.titleColor,
										)}
									>
										{activePreset.label}
									</h3>
									<p className="text-sm font-medium text-zinc-800 mt-2 max-w-[280px]">
										{activePreset.subtext}
									</p>
								</div>

								<div className="relative z-10 pt-2 border-t border-zinc-200/50 flex items-center justify-between">
									<div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-zinc-200/80 bg-white text-[9px] font-semibold text-zinc-500 shadow-xs">
										<Lock className="h-2.5 w-2.5 text-zinc-400" />
										<span>Settings Panel</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
