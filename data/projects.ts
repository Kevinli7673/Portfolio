import FleurishIMG from "@/assets/Fleurish.jpg";
import MimirIMG from "@/assets/Mimir.jpg";
import RescuebotIMG from "@/assets/Rescuebot.jpg";
import type { StaticImageData } from "next/image";
import CrisisNetImg from "@/assets/Crisis-net.png";
import VigilIMG from "@/assets/Vigil.png";
import FlashquestIMG from "@/assets/Flashquest.png";

export interface Project {
    name: string;
    url: string;
    image?: StaticImageData;
    role: string;
    year: number;
    description: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        // Gallery image from https://devpost.com/software/robolook
        image: RescuebotIMG,
        name: "Rescuebot",
        url: "https://devpost.com/software/robolook",
        role: "ROBOTICS & COMPUTER VISION",
        year: 2026,
        description: "A search-and-rescue robot that scouts dangerous spaces, maps its surroundings with LiDAR, and detects people with onboard AI. A live dashboard shows rescuers the camera feed, detections, and sensor readings.",
        tags: ["Python", "C++", "Raspberry Pi 5", "ESP32-S2", "YOLO11"],
    },
    {
        // Gallery image from https://devpost.com/software/mimir-the-ai-blackboard
        image: MimirIMG,
        name: "Mimir",
        url: "https://devpost.com/software/mimir-the-ai-blackboard",
        role: "VOICE-ASSISTED MATH TUTOR",
        year: 2026,
        description: "An AI tutor on an infinite whiteboard that sees your handwriting, listens to your questions, and draws alongside you. It guides you through math problems, turns equations into interactive graphs, and illustrates physics with animations.",
        tags: ["Next.js", "FastAPI", "LiveKit", "Gemini", "Docker"],
    },
    {
        image: CrisisNetImg,
        name: "CrisisNet",
        url: "https://devpost.com/software/crisis-net",
        role: "FRONTEND DEVELOPER",
        year: 2026,
        description: "A disaster-response platform for Tampa Bay that brings flood information, emergency alerts, and shelter locations into one dashboard. AI agents prioritize emergencies and send personalized alerts in English and Spanish.",
        tags: ["TypeScript", "Google ADK", "Next.js"],
    },
    {
        // Gallery image from https://devpost.com/software/patch-1gnzch
        image: FleurishIMG,
        name: "Fleurish",
        url: "https://devpost.com/software/patch-1gnzch",
        role: "MOBILE & BACKEND DEVELOPMENT",
        year: 2026,
        description: "A social plant-discovery app that turns everyday walks into a scavenger hunt. Identify plants with your camera, collect them in a personal garden, explore nearby sightings, and compete with friends on a leaderboard.",
        tags: ["React Native", "Supabase", "PostGIS", "Deno"],
    },
    {
        image: VigilIMG,
        name: "Vigil",
        url: "https://github.com/project-vigil-knighthacks/vigil",
        role: "FRONTEND DEVELOPER",
        year: 2026,
        description: "An open-source security monitoring tool that turns server logs into a live view of threats and activity. Connect your log files to track security events, investigate suspicious behavior, and monitor your systems from one dashboard.",
        tags: ["Next.js", "FastAPI", "SQLite", "WebSockets"],
    },
    {
        name: "FlashQuest",
        url: "https://devpost.com/software/flashquest",
        image: FlashquestIMG,
        role: "Game/UI Developer",
        year: 2026,
        description: "A study app that turns your notes into flashcards and RPG battles. Upload a PDF or Word document, review automatically generated questions, and answer correctly to fight enemies in turn-based combat.",
        tags: ["Python", "PyQt6", "GeminiAPI"]
    },

];
