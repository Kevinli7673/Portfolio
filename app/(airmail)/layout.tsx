import { Analytics } from "@vercel/analytics/next";
import { portfolioMetadata } from "@/lib/metadata";
import "./airmail.css";

const title = "Kevin Li — Software Engineer & UCF CS Student";
const description =
  "Kevin Li is a software engineer and computer science student at UCF. Explore his projects in AI, robotics, and web development, plus his experience.";

export const metadata = portfolioMetadata("/", title, description);

export default function AirmailLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {["mrssaintdelafield", "specialelite", "gochihand", "imfellenglish", "imfellenglish-italic"].map(
          (font) => (
            <link
              key={font}
              rel="preload"
              href={`/fonts/${font}.woff2`}
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
          ),
        )}
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
