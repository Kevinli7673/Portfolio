"use client";

import Link from "next/link";
import Image from "next/image";
import { experiences, type ExperienceEntry } from "@/data/experience";
import { useSectionEntrance } from "@/lib/useSectionEntrance";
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
    const sectionRef = useSectionEntrance(".Title, .caption, .Experience-card, .collection-link");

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
