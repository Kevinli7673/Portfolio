import cloud from "@/assets/airmail-cloud.png";
import balloon from "@/assets/Montgolfier_1783_LA2-Blitz-0246_blank.jpg";
import swallow from "@/assets/Swallow_Illustration.jpg";
import rose from "@/assets/Black_and_White_Dog_Rose_Drawing.jpg";
import rescuebot from "@/assets/Rescuebot.jpg";
import mimir from "@/assets/Mimir.jpg";
import { ProjectIndex, ExperienceIndex } from "./ArchiveContent";
import Navigation from "./Navigation";
import AirmailInteractions from "./AirmailInteractions";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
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
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Kevin Li",
            url: "https://kevli.dev/",
          }),
        }}
      />
      <h1 className="sr-only">Kevin Li — Software Engineer &amp; UCF CS Student</h1>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="navy" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope=".9" intercept=".1" />
            <feFuncG type="linear" slope=".75" intercept=".25" />
            <feFuncB type="linear" slope=".55" intercept=".45" />
          </feComponentTransfer>
        </filter>
      </svg>
      <div className="scroll">
        <Navigation />
        <div className="desk">
          <Envelope />
          <ProjectPostcards />
          <ExperienceBook />
          <footer>
            <div className="bye">Thanks for stopping by.</div>
            <div className="bylinks">
              <a href="https://github.com/Kevinli7673" target="_blank">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/kevin-li7673/" target="_blank">
                LinkedIn
              </a>
              <button className="again">Back to the envelope</button>
            </div>
            <img className="endart" src={swallow.src} alt="" />
          </footer>
        </div>
      </div>
      <Archive />
      <AirmailInteractions />
    </main>
  );
}

function Envelope() {
  return (
    <div className="intro">
      <div className="stage">
        <button className="mail" data-page="1" aria-label="Open Kevin Li’s letter">
          <img className="puff p1" src={cloud.src} alt="" />
          <img className="balloon etch" fetchPriority="high" src={balloon.src} alt="" />
          <img className="puff p2" src={cloud.src} alt="" />
          <span className="stamp">
            <img src={swallow.src} alt="" />
            <b>AIR MAIL</b>
          </span>
          <svg className="cancel" viewBox="0 0 205 120" aria-hidden="true">
            <defs>
              <path id="arc" d="M17 60A43 43 0 0 1 103 60" />
              <path id="bottom" d="M12 60A48 48 0 0 0 108 60" />
            </defs>
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="60" cy="60" r="54" />
              <circle cx="60" cy="60" r="51" />
              <circle cx="60" cy="60" r="35" />
              <path d="M115 37q11 -7 22 0t22 0 22 0 22 0" />
              <path d="M115 49q11 -7 22 0t22 0 22 0 22 0" />
              <path d="M115 61q11 -7 22 0t22 0 22 0 22 0" />
              <path d="M115 73q11 -7 22 0t22 0 22 0 22 0" />
              <path d="M115 85q11 -7 22 0t22 0 22 0 22 0" />
            </g>
            <g fontFamily="Special Elite,monospace" textAnchor="middle" fill="currentColor" letterSpacing="2">
              <text fontSize="14">
                <textPath href="#arc" startOffset="50%">
                  ORLANDO
                </textPath>
              </text>
              <text fontSize="14">
                <textPath href="#bottom" startOffset="50%">
                  FLORIDA
                </textPath>
              </text>
              <text fontSize="19" x="60" y="67">
                2026
              </text>
            </g>
          </svg>
          <span className="address">
            <span className="name">Kevin Li</span>
            <span className="addr">Software Engineer</span>
            <span className="addr">University of Central Florida</span>
          </span>
          <span className="open">
            Open letter
            <svg viewBox="0 0 150 12">
              <path d="M2 8Q60 1 147 6Q68 5 17 11" fill="currentColor" />
            </svg>
          </span>
        </button>
        <div className="backmail"></div>
        <div className="flapholder">
          <div className="flap"></div>
        </div>
        <div className="letter-window">
          <section className="page letter" aria-label="About Kevin">
            <div className="loc">Orlando, Florida</div>
            <img src={rose.src} alt="" className="rose etch" title="Tap to stamp the paper" />
            <h2>Hey, I’m Kevin.</h2>
            <p>
              I study computer science at UCF. Lately, I’ve been building tools that help other students find
              internships and get involved on campus.
            </p>
            <p>
              I also build robots, play Soulslikes, and have a soft spot for noodles. I’ve tucked a few of my
              projects in here.
            </p>
            <div className="sig">
              Kevin Li
              <svg className="swash" aria-hidden="true" viewBox="0 0 180 18" preserveAspectRatio="none">
                <path pathLength="1" d="M4 13 C48 4 120 1 173 5 Q179 6 162 7 Q109 9 76 14" />
              </svg>
            </div>
            <div className="sign">
              <a href="https://github.com/Kevinli7673" target="_blank">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/kevin-li7673/" target="_blank">
                LinkedIn
              </a>
              <button className="action" data-page="2">
                My projects
              </button>
            </div>
          </section>
        </div>
        <div className="front">
          <div className="pocket"></div>
        </div>
        <span className="scrollhint">
          <span>Scroll to open</span>
        </span>
      </div>
    </div>
  );
}

function ProjectPostcards() {
  return (
    <section className="work">
      <h2>Project postcards</h2>
      <p className="hint">Tap a print for a closer look</p>
      <div className="fan">
        <div className="piece">
          <button className="print" data-post="0" aria-expanded="false" aria-controls="inside">
            <span className="art">
              <img loading="lazy" src={rescuebot.src} alt="Rescuebot" />
            </span>
            <span className="caption">Rescuebot</span>
          </button>
          <p>A rescue robot that maps unsafe rooms and spots people on video.</p>
        </div>
        <div className="piece">
          <button className="print" data-post="1" aria-expanded="false" aria-controls="inside">
            <span className="art">
              <img loading="lazy" src={mimir.src} alt="Mimir equations" />
            </span>
            <span className="caption">Mimir</span>
          </button>
          <p>A math tutor that reads your handwriting and draws the next step.</p>
        </div>
        <div className="piece">
          <button className="print" data-post="2" aria-expanded="false" aria-controls="inside">
            <span className="art">
              <img
                src="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/882/912/datas/original.png"
                loading="lazy"
                width="1125"
                height="2436"
                alt="Fleurish home"
              />
              <img
                src="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/882/896/datas/original.png"
                loading="lazy"
                width="1125"
                height="2436"
                alt="Fleurish leaderboard"
              />
            </span>
            <span className="caption">Fleurish</span>
          </button>
          <p>A social app for taking plant photos and sharing them with friends.</p>
        </div>
      </div>
      <article id="inside" hidden>
        <button className="shut" aria-label="Close project">
          Close
        </button>
        <div className="large"></div>
        <div className="storytext">
          <h3></h3>
          <p></p>
          <small></small>
          <a className="action" target="_blank" rel="noopener">
            Read on Devpost
          </a>
        </div>
      </article>
      <a className="action allwork" data-book="projects" aria-haspopup="dialog" href="/projects">
        View all projects
      </a>
    </section>
  );
}

function ExperienceBook() {
  return (
    <section className="page career" aria-label="Experience">
      <div>
        <h2>Experience</h2>
        <div className="entry">
          <h3>Knight Hacks</h3>
          <button type="button" className="roleDetail">
            <span className="role">Software Developer Intern</span>
            <small>Sep 2026 – Present</small>
            <span className="stat">
              A Discord bot finds new computer science jobs for <strong>6,000+</strong> members.
            </span>
          </button>
        </div>
        <div className="entry">
          <h3>Knights Design Interactive</h3>
          <button type="button" className="roleDetail">
            <span className="role">Software Engineer Lead</span>
            <small>Jul 2026 – Present</small>
            <span className="stat">
              Led a team that built a member portal for <strong>300+</strong> members.
            </span>
          </button>
        </div>
      </div>
      <div className="second">
        <div className="entry">
          <h3>UCF SASE</h3>
          <button type="button" className="roleDetail">
            <span className="role">Software Engineer Intern</span>
            <small>Mar 2026 – Present</small>
            <span className="stat">
              QR codes cut event check-in time by <strong>75%</strong> for club members.
            </span>
          </button>
        </div>
        <div className="entry">
          <h3>UCF Institute for Simulation &amp; Training</h3>
          <button type="button" className="roleDetail">
            <span className="role">Software Engineer Intern</span>
            <small>May – Jul 2026</small>
            <span className="stat">
              Simulating radiation in VR saved <strong>$2,500</strong> per lab setup.
            </span>
          </button>
        </div>
      </div>
      <div className="booklinks">
        <a className="action" data-book="experience" aria-haspopup="dialog" href="/experience">
          View all experience
        </a>
        <a className="action" href="/resume.pdf" target="_blank" rel="noopener">
          Read my résumé
        </a>
      </div>
    </section>
  );
}

function Archive() {
  return (
    <section className="archive" aria-labelledby="bookname" role="dialog" aria-modal="true" hidden>
      <div className="binder">
        <div className="toolbar">
          <button className="return action">Back to portfolio</button>
          <span className="folio">Kevin Li</span>
        </div>
        <div className="sheets">
          <h2 id="bookname">All projects</h2>
          <div className="index" data-index="projects">
            <ProjectIndex />
          </div>
          <div className="index" data-index="experience" hidden>
            <ExperienceIndex />
          </div>
          <button className="return action">Back to portfolio</button>
        </div>
      </div>
    </section>
  );
}
