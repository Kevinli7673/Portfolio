import Link from "next/link";
import { ProjectIndex } from "../ArchiveContent";
import Navigation from "../Navigation";
import { portfolioMetadata } from "@/lib/metadata";

export const metadata = portfolioMetadata(
    "/projects",
    "Projects | Kevin Li",
    "Explore Kevin Li's projects in robotics, AI, and web development, including Rescuebot and Mimir, with technologies and links to each project.",
);

export default function ProjectsPage() {
  return (
    <main className="scroll">
      <Navigation current="projects" />
      <div className="binder">
        <div className="sheets">
          <h1>Projects</h1>
          <div className="index">
            <ProjectIndex heading="h2" />
          </div>
          <Link className="return action" href="/">Back to portfolio</Link>
        </div>
      </div>
    </main>
  );
}
