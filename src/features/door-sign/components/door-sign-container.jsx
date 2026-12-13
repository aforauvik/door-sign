/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import {useState, useEffect} from "react";
import {useDoorSign} from "../hooks/use-door-sign";
import {DoorSignDisplay} from "./door-sign-display";
import {DoorSignControl} from "./door-sign-control";
import {PinDialog} from "./pin-dialog";
import {NameOnboardingView} from "./name-onboarding-view";
import {IconLoader2} from "@tabler/icons-react";
import {
	signOutAction,
	updateUserProfileNameAction,
} from "../actions/auth-actions";

export function DoorSignContainer({userId, user}) {
	const {state, currentPreset, loading, updateStatus, updateSettings, presets} =
		useDoorSign(userId);

	const [currentUser, setCurrentUser] = useState(user);
	const [view, setView] = useState("control"); // 'control' | 'display'
	const [viewInitialized, setViewInitialized] = useState(false);
	const [isPinDialogOpen, setIsPinDialogOpen] = useState(false);
	const [isEditingName, setIsEditingName] = useState(false);

	useEffect(() => {
		setCurrentUser(user);
	}, [user]);

	useEffect(() => {
		if (typeof window !== "undefined") {
			const savedView = localStorage.getItem("door-sign-view");
			if (savedView) {
				setView(savedView);
			}
			setViewInitialized(true);
		}
	}, []);

	const needsNameOnboarding =
		Boolean(currentUser) &&
		!currentUser?.user_metadata?.full_name &&
		!currentUser?.user_metadata?.onboarding_completed;

	const handleSaveName = async (newName) => {
		const res = await updateUserProfileNameAction(newName);
		if (res?.success) {
			setCurrentUser((prev) => ({
				...prev,
				user_metadata: res.user_metadata || {
					...(prev?.user_metadata || {}),
					full_name: newName,
					onboarding_completed: true,
				},
			}));
			setIsEditingName(false);
		}
		return res;
	};

	const handleSkipNameOnboarding = async () => {
		const res = await updateUserProfileNameAction("", {skip: true});
		if (res?.success) {
			setCurrentUser((prev) => ({
				...prev,
				user_metadata: res.user_metadata || {
					...(prev?.user_metadata || {}),
					onboarding_completed: true,
				},
			}));
			setIsEditingName(false);
		}
		return res;
	};

	const handleUnlockTrigger = () => {
		if (state.pinEnabled && state.pin) {
			setIsPinDialogOpen(true);
		} else {
			setView("control");
			localStorage.setItem("door-sign-view", "control");
		}
	};

	const handleCorrectPin = () => {
		setIsPinDialogOpen(false);
		setView("control");
		localStorage.setItem("door-sign-view", "control");
	};

	const handleSignOut = async () => {
		await signOutAction();
		window.location.reload();
	};

	if (loading || !viewInitialized) {
		return (
			<div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 text-zinc-400">
				<div className="p-8 rounded-3xl border border-zinc-900 bg-zinc-950 flex flex-col items-center gap-4 shadow-2xl">
					<IconLoader2 className="h-10 w-10 text-emerald-500 animate-spin" />
					<span className="text-sm font-semibold tracking-wider uppercase">
						Loading...
					</span>
				</div>
			</div>
		);
	}

	if (isEditingName || (needsNameOnboarding && view === "control")) {
		return (
			<NameOnboardingView
				isOnboarding={!isEditingName && needsNameOnboarding}
				initialName={currentUser?.user_metadata?.full_name || ""}
				theme={state.theme}
				onSave={handleSaveName}
				onSkip={handleSkipNameOnboarding}
				onCancel={() => setIsEditingName(false)}
			/>
		);
	}

	return (
		<div className="min-h-screen flex flex-col w-full">
			{view === "display" ? (
				<DoorSignDisplay
					state={state}
					currentPreset={currentPreset}
					presets={presets}
					onUnlock={handleUnlockTrigger}
				/>
			) : (
				<DoorSignControl
					state={state}
					presets={presets}
					updateStatus={updateStatus}
					updateSettings={updateSettings}
					user={currentUser}
					onEditName={() => setIsEditingName(true)}
					onLaunch={() => {
						setView("display");
						localStorage.setItem("door-sign-view", "display");
					}}
					onSignOut={handleSignOut}
				/>
			)}

			<PinDialog
				key={isPinDialogOpen ? "open" : "closed"}
				isOpen={isPinDialogOpen}
				onClose={() => setIsPinDialogOpen(false)}
				onCorrectPin={handleCorrectPin}
				savedPin={state.pin}
				theme={state.theme}
			/>
		</div>
	);
}
