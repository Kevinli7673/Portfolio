"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Linkedin from "@/assets/linkedin-logo.svg";
import Github from "@/assets/github-logo.svg";
import Resume from "@/assets/resume-logo.svg";
import "./Nav.css";
import { useLenis } from "lenis/react";

function Nav() {
    const onHome = usePathname() === "/";
    const lenis = useLenis();

    const scrollToId = (e: React.MouseEvent<HTMLAnchorElement>, id?: string) => {
        if (!onHome || !lenis || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (id) {
            lenis?.scrollTo(`#${id}`);
        } else {
            lenis?.scrollTo(0);
        }
    };

    return (
        <>
            <div className="Navbar">
                <nav className="Nav">
                    <Link className="name" href={onHome ? "#" : "/"} onClick={(e) => scrollToId(e)}>Kevin Li</Link>
                    <ul className="mainNav">
                        <li><Link href={onHome ? "#" : "/"} onClick={(e) => scrollToId(e)}>Home</Link></li>
                        <li><Link href={onHome ? "#Experience" : "/experience"} onClick={(e) => scrollToId(e, "Experience")}>Experience</Link></li>
                        <li><Link href={onHome ? "#Projects" : "/projects"} onClick={(e) => scrollToId(e, "Projects")}>Projects</Link></li>
                    </ul>
                    <ul className="Links">
                        <li><a href="https://www.linkedin.com/in/kevin-li7673/" target="_blank"><img className="linkedin" src={Linkedin.src} alt="Linkedin logo"/></a></li>
                        <li><a href="https://github.com/Kevinli7673" target="_blank"><img className="Github" src={Github.src} alt="Github logo"/></a></li>
                        <li><a href="/resume.pdf" target="_blank"><img className="Resume" src={Resume.src} alt="Resume logo"/></a></li>
                    </ul>
                </nav>
                <hr/>
            </div>
        </>
    );
}

export default Nav;
