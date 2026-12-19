import Link from "next/link";
import { ExperienceIndex } from "../ArchiveContent";
import Navigation from "../Navigation";
import { portfolioMetadata } from "@/lib/metadata";

export const metadata = portfolioMetadata(
    "/experience",
    "Experience | Kevin Li",
    "Explore Kevin Li's software engineering internships and leadership roles at Knight Hacks, Knights Design Interactive, UCF SASE, and UCF IST.",
);

export default function ExperiencePage() {
  return (
    <main className="scroll">
      <Navigation current="experience" />
      <div className="binder">
        <div className="sheets">
          <h1>Experience</h1>
          <div className="index">
            <ExperienceIndex heading="h2" />
          </div>
          <Link className="return action" href="/">Back to portfolio</Link>
        </div>
      </div>
    </main>
  );
}
