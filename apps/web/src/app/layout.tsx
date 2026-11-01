import type { Metadata } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import "../index.css";
import { cn } from "@homepage/ui/lib/utils";
import { Flex } from "@once-ui-system/core";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ReactLenis } from "lenis/react";

import Providers from "@/components/providers";
import { JsonLd } from "@/content/json-ld";
import { getMetadata } from "@/lib/metadata";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = getMetadata();

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			data-neutral="gray"
			data-brand="blue"
			data-accent="indigo"
			data-solid="contrast"
			data-solid-style="playful"
			data-border="playful"
			data-surface="filled"
			data-transition="all"
			data-scaling="100"
			className={cn("font-sans", dmSans.variable)}
		>
			<head>
				{/* <Script
					src="//unpkg.com/react-scan/dist/auto.global.js"
					crossOrigin="anonymous"
					strategy="beforeInteractive"
				/> */}
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased`}
			>
				<ReactLenis root>
					<JsonLd />
					<Analytics />
					<SpeedInsights />
					<main>
						<Providers>
						<Flex
							fillWidth
							fillHeight
							className="bg-background"
							horizontal="center"
							vertical="start"
						>
								{children}
							</Flex>
						</Providers>{" "}
					</main>
				</ReactLenis>
			</body>
		</html>
	);
}
