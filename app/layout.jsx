import "./globals.css";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import "./nprogress.css";
import { Analytics } from "@vercel/analytics/react";
import Chat from "@/components/Chat";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

export const metadata = {
    title: "Rendy Krisna | Portofolio",

    description:
		"My name is Alvalens, I'm a web developer and I'm passionate about it. I'm currently studying at Universitas Negeri Malang.",

    author: "Rendy Krisna",
    siteUrl: "#",
    applicationName: "Rendy Krisna",

    keywords: [
		"Rendy Krisna",
		"Rendy krisna",
		"Rendy Krisna",
		"shafel",
		"Rendy Krisna",
		"Rendy Krisna",
		"bloodfallen",
		"Rendy porto",
		"Rendy um",
	],

    openGraph: {
		type: "website",
		url: "https://www.alvalens.my.id",
		title: "Rendy | Portofolio",
		site_name: "Rendy | Portofolio",
		description: "My name is Rendy, This is my portofolio website.",
		width: 1200,
		height: 630,
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Rendy Portofolio",
			},
		],
		site_name: "Rendy | Portofolio",
	}
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Chat />
				<Analytics />
			</body>
		</html>
	);
}
