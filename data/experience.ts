import type { StaticImageData } from "next/image";
import IST from "@/assets/IST.jpg";
import KH from "@/assets/KH-logo.png";
import KDI from "@/assets/KDI-logo.png";
import SASE from "@/assets/SASE-logo.png";

export interface ExperienceEntry {
    image: StaticImageData;
    role: string;
    roleClass?: string;
    company: string;
    date: string;
    location: string;
    summary: string;
    details: string[];
    tags: string[];
}

export const experiences: ExperienceEntry[] = [
    {
        image: KH,
        role: "Software Developer Intern",
        company: "Knight Hacks",
        date: "Sep 2026 – Present",
        location: "Orlando, FL",
        summary: "Built tools for the dev team and automated job discovery for 6,000+ Discord users.",
        details: [
            "Automated Discord task updates with TypeScript and tRPC, refreshing within 600 ms.",
            "Designed 7 PostgreSQL tables and 18 Zod schemas for a career job board.",
            "Scanned 309 employer boards, 10 feeds, and 3 APIs in under 3 seconds with Python.",
        ],
        tags: ["TypeScript", "tRPC", "PostgreSQL", "Python"],
    },
    {
        image: KDI,
        role: "Software Engineer Lead",
        company: "Knights Design Interactive",
        date: "Jul 2026 – Present",
        location: "Orlando, FL",
        summary: "Led six developers to ship a member portal in one semester and grow active membership by 35%.",
        details: [
            "Deployed a portal for 300+ members on AWS Lightsail with automated S3 backups.",
            "Cut login and data bugs by 50% with Drizzle ORM and PostgreSQL.",
            "Halved review rounds with PR templates and a rotating reviewer schedule.",
        ],
        tags: ["TypeScript", "Drizzle ORM", "AWS", "PostgreSQL"],
    },
    {
        image: SASE,
        role: "Software Engineer Intern",
        company: "UCF SASE",
        date: "Mar 2026 – Present",
        location: "Orlando, FL",
        summary: "Improved sign-up and event check-in for a chapter of 700+ members.",
        details: [
            "Cut sign-up time by 20% with Discord, Google, and email login through Supabase.",
            "Reduced event check-in time by 75% with QR codes and a connected database.",
            "Built Node.js Discord bots to post event reminders from the live calendar.",
        ],
        tags: ["Supabase", "Node.js", "OAuth2"],
    },
    {
        image: IST,
        role: "Software Engineer Intern",
        company: "UCF Institute for Simulation & Training",
        date: "May – Jul 2026",
        location: "Orlando, FL",
        summary: "Built a Unity VR radiation simulator running at 90 FPS on Quest 3.",
        details: [
            "Rendered alpha, beta, and gamma radiation trails in Unity with C#.",
            "Added live overview and first-person views across 10+ radiation sources.",
            "Delivered an open-source ORAU prototype that saved $2,500 per lab setup.",
        ],
        tags: ["Unity", "C#", "Virtual Reality"],
    },
];
