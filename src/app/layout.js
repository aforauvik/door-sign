import {Open_Sans, Geist_Mono} from "next/font/google";
import Script from "next/script";
import {PwaRegister} from "@/components/pwa-register";
import "./globals.css";

const openSans = Open_Sans({
	variable: "--font-sans",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "Knock Later | Digital Door Sign",
	description: "Digital door sign for your office",
	manifest: "/manifest.json",
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: "Knock Later",
	},
	icons: {
		apple: "/apple-touch-icon.png",
	},
};

export default function RootLayout({children}) {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth"
			suppressHydrationWarning
			className={`${openSans.variable} ${geistMono.variable} h-full antialiased`}
		>
			<body
				suppressHydrationWarning
				className="min-h-full flex flex-col"
			>
				<PwaRegister />
				{children}
				<Script id="microsoft-clarity" strategy="afterInteractive">
					{`
						(function(c,l,a,r,i,t,y){
							c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
							t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
							y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
						})(window, document, "clarity", "script", "zs8uszv12q");
					`}
				</Script>
			</body>
		</html>
	);
}
