import {getSessionUser} from "@/features/door-sign/actions/auth-actions";
import {DoorSignContainer} from "@/features/door-sign/components/door-sign-container";
import {LandingPage} from "@/features/landing/components/landing-page";

export const dynamic = "force-dynamic";

export const metadata = {
	title: "Knock Later | Smart Office Door Sign for Deep Focus",
	description:
		"Turn any spare iPad or tablet into a premium, interactive office door display. Control it remotely, prevent walk-in interruptions, and protect your deep focus.",
};

export default async function Home() {
	const user = await getSessionUser();

	if (!user) {
		return <LandingPage />;
	}

	return (
		<main className="flex-1 flex flex-col w-full h-full min-h-screen">
			<DoorSignContainer
				userId={user.id}
				user={{
					id: user.id,
					email: user.email,
					user_metadata: user.user_metadata,
				}}
			/>
		</main>
	);
}
