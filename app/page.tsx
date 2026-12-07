import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

export default function Home() {
    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "ProfilePage",
                    "@id": "https://kevli.dev/#profile",
                    url: "https://kevli.dev/",
                    name: "Kevin Li — Portfolio",
                    mainEntity: {
                        "@type": "Person",
                        "@id": "https://kevli.dev/#person",
                        name: "Kevin Li",
                        url: "https://kevli.dev/",
                        description: "Software engineer and computer science student at the University of Central Florida.",
                        sameAs: ["https://github.com/Kevinli7673", "https://www.linkedin.com/in/kevin-li7673/"],
                    },
                }).replace(/</g, "\\u003c") }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    name: "Kevin Li",
                    url: "https://kevli.dev/",
                }) }}
            />
            <Hero />
            <Experience />
            <Projects />
        </main>
    );
}
