import Projects from "@/components/Projects";
import { portfolioMetadata } from "@/lib/metadata";

export const metadata = portfolioMetadata(
    "/projects",
    "Projects | Kevin Li",
    "Explore Kevin Li's projects in robotics, AI, and web development, including Rescuebot and Mimir, with technologies and links to each project.",
);

export default function ProjectsPage() {
    return (
        <main>
            <Projects standalone />
        </main>
    );
}
