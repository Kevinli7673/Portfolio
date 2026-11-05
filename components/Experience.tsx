"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { experiences, type ExperienceEntry } from "@/data/experience";
import { gsap } from "@/lib/gsap";
import "./Experience.css";

function ExperienceCard({ image, role, roleClass, company, date, location, summary, details, tags }: ExperienceEntry) {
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
                        <h3 className={`Role ${roleClass ?? ""}`}>
                            <span>{role}</span>
                        </h3>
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

function Experience() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let pointer: { x: number; y: number } | null = null;
        let hovered: Element | null = null;

        const updateHover = () => {
            const target = pointer
                ? document.elementFromPoint(pointer.x, pointer.y)?.closest(".Middle")
                : null;
            const next = target && sectionRef.current?.contains(target) ? target : null;
            if (next === hovered) return;
            hovered?.removeAttribute("data-hovered");
            next?.setAttribute("data-hovered", "");
            hovered = next;
        };

        const trackPointer = (event: PointerEvent) => {
            pointer = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY } : null;
        };
        const clearPointer = () => {
            pointer = null;
            updateHover();
        };

        window.addEventListener("pointermove", trackPointer, { passive: true });
        document.addEventListener("pointerleave", clearPointer);
        window.addEventListener("blur", clearPointer);
        // Follow the cursor during Lenis scrolling and GSAP entrance animations.
        gsap.ticker.add(updateHover);
        return () => {
            window.removeEventListener("pointermove", trackPointer);
            document.removeEventListener("pointerleave", clearPointer);
            window.removeEventListener("blur", clearPointer);
            gsap.ticker.remove(updateHover);
            hovered?.removeAttribute("data-hovered");
        };
    }, []);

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
            <h2 className="Title">
                <span>Experience</span>
            </h2>
            <div className="caption">
                <p>My Professional Journey: Growth Through Internships and Leadership</p>
            </div>
            {experiences.map(experience => (<ExperienceCard key={`${experience.company}-${experience.role}`} {...experience} />))}
        </div>
    );
}

export default Experience;
