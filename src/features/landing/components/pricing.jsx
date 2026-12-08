"use client";

import {useState} from "react";
import {Check} from "lucide-react";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {PRICING_PLANS} from "../constants/content";

export function Pricing() {
	const [billingPeriod, setBillingPeriod] = useState("yearly");
	const isYearly = billingPeriod === "yearly";

	return (
		<section id="pricing" className="py-24 bg-zinc-50 border-b border-zinc-200">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-10">
					<h2 className="text-base font-semibold leading-7 text-zinc-950 uppercase tracking-widest">
						Pricing
					</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
						Choose the perfect plan for your focus
					</p>
					<p className="mt-4 text-lg leading-8 text-zinc-600">
						Free forever for a single home office. Upgrade anytime to unlock
						custom overrides, visitor knocks, and multi-device sync.
					</p>
				</div>

				{/* Billing Period Selector */}
				<div className="flex justify-center items-center mb-16 gap-3">
					<span
						className={cn(
							"text-sm font-medium",
							!isYearly ? "text-zinc-950" : "text-zinc-500",
						)}
					>
						Billed Monthly
					</span>
					<button
						type="button"
						aria-label="Toggle billing period"
						onClick={() => setBillingPeriod(isYearly ? "monthly" : "yearly")}
						className="relative h-6 w-11 rounded-full bg-zinc-950 transition-colors p-0.5 cursor-pointer"
					>
						<div
							className={cn(
								"h-5 w-5 rounded-full bg-white transition-all shadow-sm",
								isYearly ? "translate-x-5" : "translate-x-0",
							)}
						/>
					</button>
					<div className="flex items-center gap-1.5">
						<span
							className={cn(
								"text-sm font-medium",
								isYearly ? "text-zinc-950" : "text-zinc-500",
							)}
						>
							Billed Yearly
						</span>
						<span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-bold text-emerald-800">
							Save 20%
						</span>
					</div>
				</div>

				<div className="mx-auto max-w-5xl">
					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						{PRICING_PLANS.map((plan) => {
							const currentPrice = isYearly
								? plan.priceYearly
								: plan.priceMonthly;
							return (
								<div
									key={plan.name}
									className={cn(
										"flex flex-col justify-between p-8 rounded-3xl bg-white border transition-all",
										plan.popular
											? "border-zinc-950 shadow-md shadow-zinc-200 relative md:-translate-y-2 scale-100 z-10"
											: "border-zinc-200/80 shadow-sm",
									)}
								>
									{plan.popular && (
										<span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-zinc-950 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
											Most Popular
										</span>
									)}

									<div>
										<h3 className="text-lg font-bold text-zinc-950">
											{plan.name}
										</h3>
										<p className="mt-2 text-sm text-zinc-500 leading-relaxed">
											{plan.description}
										</p>

										<div className="mt-6 flex items-baseline gap-1">
											<span className="text-4xl font-extrabold tracking-tight text-zinc-950">
												${currentPrice}
											</span>
											{plan.priceMonthly > 0 && (
												<span className="text-sm font-semibold text-zinc-500">
													/ month
												</span>
											)}
										</div>

										<ul className="mt-8 space-y-4">
											{plan.features.map((feature) => (
												<li key={feature} className="flex items-start gap-3">
													<Check className="h-5 w-5 text-zinc-950 shrink-0 mt-0.5" />
													<span className="text-sm text-zinc-600">
														{feature}
													</span>
												</li>
											))}
										</ul>
									</div>

									<div className="mt-8">
										<Link
											href={plan.ctaHref}
											className={cn(
												"block w-full text-center rounded-full py-3 text-sm font-semibold transition-all shadow-sm",
												plan.popular
													? "bg-zinc-950 text-white hover:bg-zinc-900 hover:shadow-md"
													: "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-900",
											)}
										>
											{plan.ctaLabel}
										</Link>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
