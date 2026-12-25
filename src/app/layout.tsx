import { Montserrat } from "next/font/google";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "../components/layout/Header/Header";
import ScrollToTop from "../utils/ScrollToTop";
import Footer from "../components/layout/Footer/Footer";
import { BASE_URL } from "@/lib/constants";
import "@/styles/globals.scss";

const montserrat = Montserrat({
	variable: "--font-montserrat",
	weight: ["400", "500", "600"],
	subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	title: {
		template: "%s | Neresen a.s.",
		default: "Neresen a.s. – Bytové domy a domovy pro seniory",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="cs">
			<body className={montserrat.variable}>
				<ScrollToTop />
				<Header />
				{children}
				<Footer />
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
