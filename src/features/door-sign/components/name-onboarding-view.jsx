"use client";

import {useState} from "react";
import Image from "next/image";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {IconArrowLeft, IconLoader2, IconUser} from "@tabler/icons-react";

export function NameOnboardingView({
	isOnboarding = true,
	initialName = "",
	theme = "dark",
	onSave,
	onSkip,
	onCancel,
}) {
	const [name, setName] = useState(initialName);
	const [saving, setSaving] = useState(false);
	const [skipping, setSkipping] = useState(false);
	const [error, setError] = useState("");

	const isLight = theme === "light";
	const busy = saving || skipping;

	const handleSubmit = async (e) => {
		e.preventDefault();
		const trimmed = name.trim();
		if (!trimmed) {
			setError("Please enter your name.");
			return;
		}

		setSaving(true);
		setError("");

		const res = await onSave(trimmed);
		if (!res?.success) {
			setError(res?.error || "Could not save your name. Please try again.");
			setSaving(false);
		}
	};

	const handleSkip = async () => {
		if (busy) return;
		setSkipping(true);
		setError("");

		const res = await onSkip();
		if (!res?.success) {
			setError(res?.error || "Something went wrong. Please try again.");
			setSkipping(false);
		}
	};

	return (
		<div
			className={`flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 ${
				isLight ? "bg-zinc-50 text-zinc-900" : "bg-zinc-950 text-zinc-100"
			}`}
		>
			<div className="flex w-full max-w-sm flex-col gap-6">
				<div className="flex items-center justify-center">
					<Image
						src={isLight ? "/logo-black.svg" : "/logo-white.svg"}
						alt="Knock Later Logo"
						width={50}
						height={50}
					/>
				</div>

				<Card
					className={
						isLight
							? "border-zinc-200 bg-white text-zinc-900 shadow-sm"
							: "border-zinc-800 bg-zinc-950 text-zinc-100"
					}
				>
					<CardHeader className="text-center">
						<CardTitle
							className={`text-xl font-bold ${
								isLight ? "text-zinc-900" : "text-zinc-200"
							}`}
						>
							{isOnboarding ? "What Should We Call You?" : "Update Your Name"}
						</CardTitle>
						<CardDescription
							className={isLight ? "text-zinc-500" : "text-zinc-400"}
						>
							{isOnboarding
								? "Add your name to personalize your dashboard greeting. You can skip this or change it anytime."
								: "This name appears in your dashboard greeting and profile menu."}
						</CardDescription>
					</CardHeader>

					<CardContent className="space-y-4">
						{error && (
							<div
								role="alert"
								className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 text-center font-medium"
							>
								{error}
							</div>
						)}

						<form onSubmit={handleSubmit} className="flex flex-col gap-4">
							<div className="flex flex-col gap-2">
								<Label
									htmlFor="profile-display-name"
									className={`text-xs font-medium ${
										isLight ? "text-zinc-700" : "text-zinc-300"
									}`}
								>
									Your name
								</Label>
								<Input
									id="profile-display-name"
									type="text"
									placeholder="e.g. Alex"
									autoComplete="name"
									autoFocus
									maxLength={60}
									disabled={busy}
									value={name}
									onChange={(e) => {
										setName(e.target.value);
										if (error) setError("");
									}}
									className={
										isLight
											? "h-10 bg-zinc-50 border-zinc-200 text-zinc-900 placeholder:text-zinc-400"
											: "h-10 bg-zinc-900/80 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:border-zinc-600 focus-visible:ring-zinc-700/40"
									}
								/>
							</div>

							<Button
								type="submit"
								disabled={busy || !name.trim()}
								className={`w-full h-[40px] font-medium rounded-[8px] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm text-[14px] ${
									isLight
										? "bg-zinc-950 hover:bg-zinc-800 text-white"
										: "bg-white hover:bg-zinc-200 text-zinc-950"
								}`}
							>
								{saving ? (
									<>
										<IconLoader2 className="h-4 w-4 animate-spin" />
										<span>Saving...</span>
									</>
								) : (
									<>
										<IconUser className="h-4 w-4" />
										<span>
											{isOnboarding ? "Save & Continue" : "Save Name"}
										</span>
									</>
								)}
							</Button>

							{isOnboarding ? (
								<button
									type="button"
									onClick={handleSkip}
									disabled={busy}
									className={`w-full text-center text-xs transition-colors cursor-pointer py-1 disabled:opacity-50 ${
										isLight
											? "text-zinc-500 hover:text-zinc-800"
											: "text-zinc-400 hover:text-zinc-200"
									}`}
								>
									{skipping ? "Skipping..." : "Skip for now"}
								</button>
							) : (
								<button
									type="button"
									onClick={onCancel}
									disabled={busy}
									className={`inline-flex items-center justify-center gap-1 w-full text-xs transition-colors cursor-pointer py-1 disabled:opacity-50 ${
										isLight
											? "text-zinc-500 hover:text-zinc-800"
											: "text-zinc-400 hover:text-zinc-200"
									}`}
								>
									<IconArrowLeft className="h-3.5 w-3.5" />
									<span>Back to dashboard</span>
								</button>
							)}
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
