import {LandingHeader} from "@/features/landing/components/landing-header";
import {LandingFooter} from "@/features/landing/components/landing-footer";

export const metadata = {
	title: "Privacy Policy | Knock Later",
	description: "Privacy Policy for Knock Later door sign application.",
};

export default function PrivacyPage() {
	return (
		<div className="min-h-screen flex flex-col bg-white text-zinc-900">
			<LandingHeader />

			<main className="flex-1 pt-28 pb-16">
				<div className="mx-auto max-w-3xl px-6 lg:px-8">
					<div className="border-b border-zinc-200 pb-6">
						<h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
							Privacy Policy
						</h1>
						<p className="mt-2 text-sm text-zinc-500">
							Last updated: July 11, 2026
						</p>
					</div>

					<div className="mt-8 space-y-6 text-base leading-7 text-zinc-600">
						<p>
							At Knock Later, we take your privacy seriously. This Privacy
							Policy describes how we collect, use, and disclose your personal
							information when you use our services.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							1. Information We Collect
						</h2>
						<p>
							We collect information you provide directly to us when you create
							an account, customize status presets, or communicate with us. This
							information may include:
						</p>
						<ul className="list-disc pl-5 space-y-2">
							<li>
								Your email address used for passwordless one-time passcode (OTP)
								authentication
							</li>
							<li>Profile configurations and custom preset details</li>
							<li>
								Device specifications of active tablet screens and remote
								controls
							</li>
						</ul>
						<p className="italic text-zinc-600 text-sm bg-zinc-50 border border-zinc-200/60 p-4 rounded-xl">
							<strong>Note on Passwords:</strong> We handle user
							authentication exclusively through passwordless email one-time
							passcodes (OTP). We do not collect, store, or have access to
							passwords.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							2. How We Use Your Information
						</h2>
						<p>
							We use the information we collect to operate, maintain, and
							improve our services, including:
						</p>
						<ul className="list-disc pl-5 space-y-2">
							<li>
								Syncing your status presets in real-time between your controller
								and display tablet
							</li>
							<li>
								Securing your status endpoints and authenticating users via
								email verification codes
							</li>
							<li>Providing customer support and notifications</li>
						</ul>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							3. Real-Time Status Data
						</h2>
						<p>
							Knock Later operates as a real-time status communication utility.
							We transmit status updates and configuration settings via
							encrypted cloud protocols to update active tablets. We do not
							inspect, log, or persist status transitions beyond maintaining the
							current active state for your displays.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							4. Sharing of Information &amp; No Sale of Data
						</h2>
						<p>
							We do not sell, trade, rent, or lease your personal information to
							third parties. We do not share your data with advertisers,
							marketers, or data brokers.
						</p>
						<p>
							We only share information with trusted service providers who
							assist us in operating our platform (such as our database, email
							delivery, and hosting infrastructure providers) under strict
							confidentiality agreements. We may also disclose data if required
							by law.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							5. Data Security
						</h2>
						<p>
							We employ industry-standard encryption protocols (SSL/TLS) for all
							data in transit and at rest. However, no security system is
							impenetrable, and we cannot guarantee the absolute security of our
							database.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							6. Changes to This Policy
						</h2>
						<p>
							We may update this Privacy Policy from time to time. We will
							notify you of any changes by posting the new policy on this page
							and updating the date above.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							7. Contact Us
						</h2>
						<p>
							If you have any questions or feedback about this Privacy Policy,
							please reach out to us at support@knocklater.app.
						</p>
					</div>
				</div>
			</main>

			<LandingFooter />
		</div>
	);
}
