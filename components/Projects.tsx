"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects, type Project } from "@/data/projects";
import { gsap } from "@/lib/gsap";
import "./Projects.css";

function ProjectsCard({ heading: Heading, name, role, year, description, tags, image, url }: Project & { heading: "h2" | "h3" }) {
    return (
        <div className={`ProjectCard${image ? " has-preview" : ""}`} style={image ? { "--card-image": `url(${image.src})` } as React.CSSProperties : undefined}>
            {image && <Image className="project-image" src={image} alt={`${name} preview`} sizes="(max-width: 768px) 90vw, 1px" />}
            <Heading className="Name text">
                <a href={url} target="_blank" rel="noopener noreferrer">{name}<span className="sr-only"> (opens in a new tab)</span></a>
            </Heading>
            <div className="Role">
                <span>{role}</span>
            </div>
            <div className="Year text">
                <span>{year}</span>
            </div>
            <div className="Description text">
                <p>{description}</p>
            </div>
            <div className="Tags">
                {tags.map(tag => <span key={tag} className="tag text">{tag}</span>)}
            </div>
        </div>
    );
}

function Projects({ standalone = false }: { standalone?: boolean }) {
    const entries = standalone ? projects : projects.slice(0, 4);
    const Heading = standalone ? "h1" : "h2";
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>(".ProjectCard").forEach(card => {
                gsap.from(card, {
                    opacity: 0,
                    y: 40,
                    scale: 0.96,
                    duration: 0.7,
                    ease: "power2.out",
                    scrollTrigger: {
                        once: true,
                        trigger: card,
                        start: "top 85%",
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="Project-Section" id="Projects" ref={sectionRef}>
            <Heading className={standalone ? "collection-title" : "sr-only"}>Projects</Heading>
            <div className="Hover_caption">
                <span>Hover to preview</span>
            </div>
            <div className="projects-grid">
                {entries.map(p => <ProjectsCard heading={standalone ? "h2" : "h3"} key={p.name} {...p} />)}
            </div>
            {!standalone && <Link className="collection-link" href="/projects">View all projects</Link>}
        </div>
    );
}

export default Projects;
