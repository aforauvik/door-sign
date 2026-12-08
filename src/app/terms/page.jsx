import {LandingHeader} from "@/features/landing/components/landing-header";
import {LandingFooter} from "@/features/landing/components/landing-footer";

export const metadata = {
	title: "Terms of Service | Knock Later",
	description: "Terms of Service for Knock Later door sign application.",
};

export default function TermsPage() {
	return (
		<div className="min-h-screen flex flex-col bg-white text-zinc-900">
			<LandingHeader />

			<main className="flex-1 pt-28 pb-16">
				<div className="mx-auto max-w-3xl px-6 lg:px-8">
					<div className="border-b border-zinc-200 pb-6">
						<h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
							Terms of Service
						</h1>
						<p className="mt-2 text-sm text-zinc-500">
							Last updated: July 11, 2026
						</p>
					</div>

					<div className="mt-8 space-y-6 text-base leading-7 text-zinc-600">
						<p>
							By using Knock Later, you agree to comply with and be bound by the
							following Terms of Service. Please review them carefully before
							using our software.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							1. Acceptance of Terms
						</h2>
						<p>
							By registering for or accessing Knock Later, you signify your
							agreement to these Terms of Service. If you do not agree, you must
							immediately cease all use of our services.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							2. Use of Service
						</h2>
						<p>
							Knock Later provides web-based software to convert secondary
							devices (tablets, old phones) into smart display panels synced
							with a controller. You are solely responsible for:
						</p>
						<ul className="list-disc pl-5 space-y-2">
							<li>
								Maintaining the security of your logged-in browser session and
								protecting access to the email account used for one-time
								passcode (OTP) sign-in
							</li>
							<li>
								Ensuring your devices support standard modern browsers and Web
								APIs (e.g. Wake Lock)
							</li>
							<li>
								Providing all hardware, tablet stands, power supplies, and
								network connectivity required
							</li>
						</ul>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							3. Fair Usage &amp; Prohibited Activities
						</h2>
						<p>
							You agree not to abuse the server resources or attempt
							unauthorized access to another user&apos;s display endpoints. Any
							automation, bulk crawling, or screen scraping that degrades server
							performance is strictly prohibited.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							4. Disclaimers &amp; Limitation of Liability
						</h2>
						<p>
							Knock Later is provided &ldquo;as is&rdquo; and &ldquo;as
							available&rdquo; without warranty of any kind. We do not guarantee
							uninterrupted service, that your display will never lose network
							synchronization, or that the sleep prevention feature will
							function flawlessly on all legacy hardware configurations.
						</p>
						<p>
							Under no circumstances shall Knock Later be liable for any direct,
							indirect, incidental, or consequential damages resulting from
							walk-in interruptions, lost focus time, hardware failure, or
							service degradation.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							5. Termination
						</h2>
						<p>
							We reserve the right to suspend or terminate your account at our
							sole discretion, without prior notice, if we believe your usage
							patterns violate these Terms of Service.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">
							6. Governing Law
						</h2>
						<p>
							These Terms of Service are governed by and construed in accordance
							with the laws of the jurisdiction of our company headquarters,
							without regard to conflict of law principles.
						</p>

						<h2 className="text-xl font-bold text-zinc-900 mt-8">7. Contact</h2>
						<p>
							For questions or clarifications regarding these Terms of Service,
							please contact support@knocklater.app.
						</p>
					</div>
				</div>
			</main>

			<LandingFooter />
		</div>
	);
}
