import type { Metadata } from "next";
import { Geist, Inika, JetBrains_Mono, Lora, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import LenisProvider from "@/components/LenisProvider";
import "./globals.css";

const geist = Geist({
    variable: "--font-geist",
    subsets: ["latin"],
});

const inika = Inika({
    variable: "--font-inika",
    weight: ["400", "700"],
    subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
});

const lora = Lora({
    variable: "--font-lora",
    subsets: ["latin"],
});

const sourceSerif4 = Source_Serif_4({
    variable: "--font-source-serif-4",
    subsets: ["latin"],
});

const title = "Kevin Li — Software Engineer & UCF CS Student";
const description = "Kevin Li is a software engineer and computer science student at UCF. Explore his projects in AI, robotics, and web development, plus his experience.";

export const metadata: Metadata = {
    metadataBase: new URL("https://kevli.dev"),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "/",
        siteName: "Kevin Li",
        title,
        description,
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [{ url: "/opengraph-image", alt: "Kevin Li — Software Engineer. CS @ UCF." }],
    },
    icons: { icon: "/campfire.gif" },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${geist.variable} ${inika.variable} ${jetbrainsMono.variable} ${lora.variable} ${sourceSerif4.variable}`}
        >
            <body suppressHydrationWarning>
                <LenisProvider>
                    <Nav />
                    {children}
                    <Analytics />
                </LenisProvider>
            </body>
        </html>
    );
}
