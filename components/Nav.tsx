import Link from "next/link";
import Linkedin from "@/assets/linkedin-logo.svg";
import Github from "@/assets/github-logo.svg";
import Resume from "@/assets/resume-logo.svg";
import "./Nav.css";

function Nav() {
    return (
        <>
            <div className="Navbar">
                <nav className="Nav">
                    <Link className="name" href="/">Kevin Li</Link>
                    <ul className="mainNav">
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/experience">Experience</Link></li>
                        <li><Link href="/projects">Projects</Link></li>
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
