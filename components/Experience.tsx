"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { experiences, type ExperienceEntry } from "@/data/experience";
import { gsap } from "@/lib/gsap";
import "./Experience.css";

function ExperienceCard({ heading: Heading, image, role, roleClass, company, date, location, summary, details, tags }: ExperienceEntry & { heading: "h2" | "h3" }) {
    return (
        <>
            <div className="Experience-card">
                <div className="Left">
                    <div className="Image">
                        <Image src={image} alt={`${company} logo`} sizes="(max-width: 768px) 56px, (max-width: 1000px) 80px, (min-width: 1814px) 272px, (min-width: 1600px) 15vw, (min-width: 1414px) 212px, 15vw" />
                    </div>
                </div>
                <div className="Middle">
                    <div className="Experience-heading">
                        <Heading className={`Role ${roleClass ?? ""}`}>
                            <span>{role}</span>
                        </Heading>
                        <div className="Date"><span>{date}</span></div>
                    </div>
                    <div className="Company">
                        <span>{company}</span>
                    </div>
                    <div className="Location">
                        <span>{location}</span>
                    </div>
                    <div className="Summary">
                        <p>{summary}</p>
                    </div>
                    <div className="Detail">
                        {details.map(detail => <p key={detail} className="details"><span className="Arrow">→ </span>{detail}</p>)}
                    </div>
                    <div className="Tags">
                        {tags.map(tag => (<span key={tag} className="tags">{tag}</span>))}
                    </div>
                </div>
            </div>
        </>
    );
}

function Experience({ standalone = false }: { standalone?: boolean }) {
    const entries = standalone ? experiences : experiences.slice(0, 2);
    const Heading = standalone ? "h1" : "h2";
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const motion = gsap.matchMedia();
        motion.add("(prefers-reduced-motion: no-preference)", () => {
            const ctx = gsap.context(() => {
                gsap.from([".Title", ".caption"], {
                    opacity: 0,
                    y: 16,
                    duration: 0.55,
                    ease: "power3.out",
                    stagger: 0.15,
                    scrollTrigger: {
                        once: true,
                        trigger: sectionRef.current,
                        start: "top 80%",
                    },
                });

                gsap.utils.toArray<HTMLElement>(".Experience-card").forEach(card => {
                    gsap.from(card, {
                        opacity: 0,
                        y: 20,
                        duration: 0.55,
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
        });

        return () => motion.revert();
    }, []);

    return (
        <div className="experience" id="Experience" ref={sectionRef}>
            <Heading className="Title">
                <span>Experience</span>
            </Heading>
            <div className="caption">
                <p>My Professional Journey: Growth Through Internships and Leadership</p>
            </div>
            {entries.map(experience => (<ExperienceCard heading={standalone ? "h2" : "h3"} key={`${experience.company}-${experience.role}`} {...experience} />))}
            {!standalone && <Link className="collection-link" href="/experience">View all experience</Link>}
        </div>
    );
}

export default Experience;
