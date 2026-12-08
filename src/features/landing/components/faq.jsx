"use client";

import {useState} from "react";
import {Plus, Minus} from "lucide-react";
import {cn} from "@/lib/utils";
import {FAQ_ITEMS} from "../constants/content";

export function Faq() {
	const [openIndex, setOpenIndex] = useState(null);

	return (
		<section id="faq" className="py-24 bg-white">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl text-center mb-16">
					<h2 className="text-base font-semibold leading-7 text-zinc-950 uppercase tracking-widest">
						Frictionless Focus
					</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
						Frequently Asked Questions
					</p>
				</div>

				<dl className="mx-auto max-w-3xl divide-y divide-zinc-200">
					{FAQ_ITEMS.map((item, index) => {
						const isOpen = openIndex === index;
						return (
							<div key={item.question} className="py-6">
								<dt>
									<button
										type="button"
										aria-expanded={isOpen}
										onClick={() => setOpenIndex(isOpen ? null : index)}
										className="flex w-full items-start justify-between text-left text-zinc-950 cursor-pointer"
									>
										<span className="text-base font-bold leading-7">
											{item.question}
										</span>
										<span className="ml-6 flex h-7 items-center text-zinc-400">
											{isOpen ? (
												<Minus
													className="h-5 w-5 text-zinc-950"
													aria-hidden="true"
												/>
											) : (
												<Plus className="h-5 w-5" aria-hidden="true" />
											)}
										</span>
									</button>
								</dt>
								<dd
									className={cn(
										"pr-12 transition-all duration-200 overflow-hidden",
										isOpen ? "max-h-[240px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0",
									)}
								>
									<p className="text-sm leading-6 text-zinc-600">
										{item.answer}
									</p>
								</dd>
							</div>
						);
					})}
				</dl>
			</div>
		</section>
	);
}
