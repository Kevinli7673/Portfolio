import Experience from "@/components/Experience";
import { portfolioMetadata } from "@/lib/metadata";

export const metadata = portfolioMetadata(
    "/experience",
    "Experience | Kevin Li",
    "Explore Kevin Li's software engineering internships and leadership roles at Knight Hacks, Knights Design Interactive, UCF SASE, and UCF IST.",
);

export default function ExperiencePage() {
    return (
        <main>
            <Experience standalone />
        </main>
    );
}
