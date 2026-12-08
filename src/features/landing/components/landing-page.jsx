import {LandingHeader} from "./landing-header";
import {LandingHero} from "./landing-hero";
import {DeviceCompatibility} from "./device-compatibility";
import {InteractiveDemo} from "./interactive-demo";
import {LandingFeatures} from "./landing-features";
import {HowItWorks} from "./how-it-works";
import {Testimonials} from "./testimonials";
// import {Pricing} from "./pricing";
import {Faq} from "./faq";
import {LandingFooter} from "./landing-footer";

export function LandingPage() {
	return (
		<div className="min-h-screen flex flex-col bg-white text-zinc-900">
			<LandingHeader />

			<main className="flex-1 pt-16">
				<LandingHero />
				<DeviceCompatibility />
				<InteractiveDemo />
				<LandingFeatures />
				<HowItWorks />
				<Testimonials />
				{/* <Pricing /> */}
				<Faq />
			</main>

			<LandingFooter />
		</div>
	);
}
