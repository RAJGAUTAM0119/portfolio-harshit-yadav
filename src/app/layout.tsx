import type { Metadata } from "next";
import "./globals.css";
import CursorFollower from "./components/cursor/CustomCursor";
import MeshBackground from "./components/meshbackground/Meshbackground";

export const metadata: Metadata = {
	title: "Portfolio Harshit Yadav",
	description:
		"Hello i'm Harshit Yadav Full Stack developer i create stunning websites and have interest in SEO and Digital Marketing. Here i showcased my best work experience ",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
		return (
		<html lang="en" className="h-full overflow-x-hidden scroll-smooth">
			<body className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
				<CursorFollower />
				<MeshBackground />
				{children}
			</body>
		</html>
	);
}
