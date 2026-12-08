import {
	CheckCircle2,
	Users,
	Tv,
	Settings2,
	Clock,
	Lock,
	Tablet,
	Download,
	CloudSync,
	UserPlus,
	Compass,
	Wifi,
} from "lucide-react";

export const DEMO_PRESETS = [
	{
		id: "available",
		label: "Available",
		badgeText: "Available",
		subtext: "Please knock before entering.",
		colorClass: "bg-emerald-500",
		borderClass: "border-emerald-500/30",
		glowClass: "shadow-emerald-500/10",
		textClass: "text-emerald-600",
		icon: CheckCircle2,
		gradient: "from-emerald-50 to-white",
		activeBg: "bg-emerald-50/30",
		activeBorder: "border-emerald-500",
		activeText: "text-emerald-600",
		activeIconBg: "bg-emerald-100 text-emerald-600",
		activeDot: "bg-emerald-500",
		activeDotWrapper: "border-emerald-200 bg-emerald-50 text-emerald-600",
		bgClass: "bg-[#f0fdf4]",
		circleColor: "bg-emerald-500",
		titleColor: "text-emerald-600",
	},
	{
		id: "meeting",
		label: "In a Meeting",
		badgeText: "In a Meeting",
		subtext: "Please do not disturb unless urgent.",
		colorClass: "bg-amber-500",
		borderClass: "border-amber-500/30",
		glowClass: "shadow-amber-500/10",
		textClass: "text-amber-600",
		icon: Users,
		gradient: "from-amber-50 to-white",
		finishTime: "11:30 AM",
		activeBg: "bg-emerald-50/30",
		activeBorder: "border-emerald-500",
		activeText: "text-emerald-600",
		activeIconBg: "bg-emerald-100 text-emerald-600",
		activeDot: "bg-emerald-500",
		activeDotWrapper: "border-emerald-200 bg-emerald-50 text-emerald-600",
		bgClass: "bg-[#fff1f2]",
		circleColor: "bg-rose-600",
		titleColor: "text-rose-600",
	},
	{
		id: "audio-recording",
		label: "Live Streaming",
		badgeText: "ON AIR",
		subtext: "Please keep noise to a minimum.",
		colorClass: "bg-rose-500",
		borderClass: "border-rose-500/30",
		glowClass: "shadow-rose-500/20",
		textClass: "text-rose-600",
		icon: Tv,
		gradient: "from-rose-50 to-white",
		hasPulse: true,
		activeBg: "bg-emerald-50/30",
		activeBorder: "border-emerald-500",
		activeText: "text-emerald-600",
		activeIconBg: "bg-emerald-100 text-emerald-600",
		activeDot: "bg-emerald-500",
		activeDotWrapper: "border-emerald-200 bg-emerald-50 text-emerald-600",
		bgClass: "bg-[#fff1f2]",
		circleColor: "bg-rose-600",
		titleColor: "text-rose-600",
	},
];

export const DEVICE_HIGHLIGHTS = [
	{
		title: "Reuse Old Hardware",
		description:
			"Mount any old tablet or screen you have lying around. iPad, Kindle Fire, or Android.",
		icon: Tablet,
	},
	{
		title: "Zero Downloads Required",
		description:
			"Run on any modern web browser or install easily as a Progressive Web App (PWA).",
		icon: Download,
	},
	{
		title: "Synced Across Devices",
		description:
			"Your status panel and active screens stay locked and completely synchronized instantly.",
		icon: CloudSync,
	},
];

export const CORE_FEATURES = [
	{
		title: "Custom Presets",
		description:
			"Tailor to your workflow. Customize colors, icons, and default subtext messages.",
		icon: Settings2,
	},
	{
		title: "Schedule Status Updates",
		description:
			"Schedule status to automatically update for the next event.",
		icon: Clock,
	},
	{
		title: "PIN-Locked Control Panel",
		description:
			"Stop accidental tampering. Secure the settings and status panel of the door-mounted tablet behind a custom 4-digit PIN code.",
		icon: Lock,
	},
];

export const ONBOARDING_STEPS = [
	{
		step: "01",
		title: "Sign Up For Free",
		description:
			"Sign up and use your existing presets or add your custom presets.",
		icon: UserPlus,
	},
	{
		step: "02",
		title: "Load the Tablet Display",
		description:
			"Sign in on your tablet, tap launch display, and mount it outside your door.",
		icon: Compass,
	},
	{
		step: "03",
		title: "Control From Anywhere",
		description:
			"Update your door display instantly with the web dashboard. No need to ever leave your seat.",
		icon: Wifi,
	},
];

export const TESTIMONIALS = [
	{
		name: "Marcus Thorne",
		role: "Lead Software Architect",
		company: "Stripe (Remote)",
		quote:
			"Knock Later has completely eliminated awkward walk-ins during critical client meetings. I mounted a cheap Kindle Fire outside my door, and my kids know exactly when it's safe to come in. Absolute game-changer.",
		rating: 5,
	},
	{
		name: "Sarah Lin",
		role: "Content Creator & Podcaster",
		company: "Solo-podcaster",
		quote:
			"Audio recording requires 100% silence. With the live status panel synchronized to my stream board, my household knows the exact second my mic is hot. No more ruined takes or re-recordings!",
		rating: 5,
	},
	{
		name: "David Vance",
		role: "Senior Full Stack Dev",
		company: "Linear (Remote)",
		quote:
			"Tapping focus mode sets a countdown timer on the screen. It keeps me in deep focus without having to constantly lock or unlock my door. My roommate loves that they can see my status at a glance.",
		rating: 5,
	},
];

export const PRICING_PLANS = [
	{
		name: "Starter",
		priceMonthly: 0,
		priceYearly: 0,
		description: "Perfect for single home office setups.",
		ctaLabel: "Get Started Free",
		ctaHref: "/login",
		features: [
			"1 Active door display screen",
			"4 Standard status presets",
			"Basic web control board",
			"Standard screen wake-lock",
			"Real-time cloud updates",
		],
		popular: false,
	},
	{
		name: "Pro",
		priceMonthly: 5,
		priceYearly: 4,
		description: "For power remote workers & creators.",
		ctaLabel: "Start 7-Day Free Trial",
		ctaHref: "/login",
		features: [
			"Up to 3 Active display screens",
			"Unlimited custom presets & icons",
			"Custom status text overrides",
			"Visitor knock push notifications",
			"PIN-protected screen settings",
			"Countdown status timers",
		],
		popular: true,
	},
	{
		name: "Team",
		priceMonthly: 15,
		priceYearly: 12,
		description: "For offices and co-working spaces.",
		ctaLabel: "Contact Sales",
		ctaHref: "/login",
		features: [
			"Up to 15 Active display screens",
			"Centralized team admin dashboard",
			"Shared status management",
			"Custom team branding & styles",
			"Priority support desk",
		],
		popular: false,
	},
];

export const FAQ_ITEMS = [
	{
		question: "What tablets or screens does Knock Later support?",
		answer:
			"Knock Later runs entirely inside standard web browsers. You can reuse any spare device: an old iPad, Android tablet, Kindle Fire, or even an old smartphone. No app store downloads or special hardware are required.",
	},
	{
		question: "Can I change my status remotely from my desk?",
		answer:
			"Yes, absolutely. Once your tablet is set up outside your door, you control it from your phone, laptop, or desktop dashboard. Changing your status instantly updates the door sign screen via the cloud in milliseconds.",
	},
	{
		question: "How does the Screen Wake-Lock work?",
		answer:
			"Knock Later uses the modern W3C Wake Lock API to prevent your tablet from dimming or falling asleep. For older browsers or tablets that do not support this natively, we include an automated silent video playback loop to ensure the display stays on.",
	},
	{
		question: "Is my door display secure from unauthorized changes?",
		answer:
			"Yes. You can enable a PIN lock on your door sign. When visitors, roommates, or children tap the display, they will be prompted to enter your 4-digit PIN before they can access the settings panel or change your status.",
	},
	{
		question: "Can I type custom status overlay messages?",
		answer:
			"Yes! You can type custom status override messages (e.g. 'Lunch break, back at 2:00 PM' or 'Focusing, do not disturb') and specify finish times that will display on the screen.",
	},
];
