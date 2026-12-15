import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
        title: "SIBKO Limited — Engineering Productivity Software for SolidWorks",
        description: "Practical automation tools that eliminate repetitive CAD work and help engineers focus on design.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				{children}
				<footer className="border-t border-neutral-200 bg-neutral-50 px-6 py-6 text-neutral-600">
					<p className="mx-auto max-w-6xl text-xs leading-relaxed">
						Disclaimer: SolidWorks is a registered trademark of Dassault Systèmes. This product is an independent third-party tool and is not affiliated with, endorsed by, sponsored by, or approved by Dassault Systèmes or SolidWorks Corporation.
					</p>
				</footer>
			</body>
		</html>
	);
}
