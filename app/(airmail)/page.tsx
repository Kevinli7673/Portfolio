import cloud from "@/assets/airmail-cloud.png";
import balloon from "@/assets/Montgolfier_1783_LA2-Blitz-0246_blank.jpg";
import swallow from "@/assets/Swallow_Illustration.jpg";
import rose from "@/assets/Black_and_White_Dog_Rose_Drawing.jpg";
import rescuebot from "@/assets/Rescuebot.jpg";
import mimir from "@/assets/Mimir.jpg";
import crisisNet from "@/assets/Crisis-net.png";
import vigil from "@/assets/Vigil.png";
import flashquest from "@/assets/Flashquest.png";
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
        <nav aria-label="Main">
          <button type="button" aria-current="page">Home</button>
          <a href="/projects">Projects</a>
          <a href="/experience">Experience</a>
        </nav>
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
            <article className="projectRow">
              <figure className="thumb t0">
                <img loading="lazy" src={rescuebot.src} alt="Rescuebot" />
              </figure>
              <div>
                <small>Search and rescue</small>
                <h3>Rescuebot</h3>
                <p>
                  Rescuers can send this robot into unsafe areas. It maps each room and highlights people on live
                  video so the team knows where to look.
                </p>
                <p className="tools">Python, C++, Raspberry Pi 5, ESP32-S2, YOLO11</p>
                <a className="action" target="_blank" rel="noopener" href="https://devpost.com/software/robolook">
                  Read on Devpost
                </a>
              </div>
            </article>
            <article className="projectRow">
              <figure className="thumb t1">
                <img loading="lazy" src={mimir.src} alt="Mimir" />
              </figure>
              <div>
                <small>Math tutor</small>
                <h3>Mimir</h3>
                <p>
                  Write a problem on Mimir’s whiteboard and ask a question out loud. The tutor reads your work,
                  then draws the next step or plots a graph.
                </p>
                <p className="tools">Next.js, FastAPI, LiveKit, Gemini, Docker</p>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener"
                  href="https://devpost.com/software/mimir-the-ai-blackboard"
                >
                  Read on Devpost
                </a>
              </div>
            </article>
            <article className="projectRow">
              <figure className="thumb t2">
                <img
                  src="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/882/912/datas/original.png"
                  loading="lazy"
                  alt="Fleurish"
                />
                <img
                  src="https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/882/896/datas/original.png"
                  loading="lazy"
                  alt="Fleurish leaderboard"
                />
              </figure>
              <div>
                <small>Social app</small>
                <h3>Fleurish</h3>
                <p>
                  Fleurish identifies plants from photos you take. Share your pictures with friends, see what
                  they’ve found, and save your favorite posts.
                </p>
                <p className="tools">React Native, Supabase, PostGIS, Deno</p>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener"
                  href="https://devpost.com/software/patch-1gnzch"
                >
                  Read on Devpost
                </a>
              </div>
            </article>
            <article className="projectRow">
              <figure className="thumb t3">
                <img loading="lazy" src={crisisNet.src} alt="CrisisNet" />
              </figure>
              <div>
                <small>Emergency alerts</small>
                <h3>CrisisNet</h3>
                <p>
                  People in Tampa Bay can use CrisisNet to check flood conditions, find nearby shelters, and get
                  emergency alerts in English or Spanish.
                </p>
                <p className="tools">TypeScript, Google ADK, Next.js</p>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener"
                  href="https://devpost.com/software/crisis-net"
                >
                  Read on Devpost
                </a>
              </div>
            </article>
            <article className="projectRow">
              <figure className="thumb t4">
                <img loading="lazy" src={vigil.src} alt="Vigil" />
              </figure>
              <div>
                <small>Server monitoring</small>
                <h3>Vigil</h3>
                <p>
                  Vigil helps people who run servers spot security problems. It shows unusual activity as it
                  happens and lets them review past events.
                </p>
                <p className="tools">Next.js, FastAPI, SQLite, WebSockets</p>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener"
                  href="https://github.com/project-vigil-knighthacks/vigil"
                >
                  See on GitHub
                </a>
              </div>
            </article>
            <article className="projectRow">
              <figure className="thumb t5">
                <img loading="lazy" src={flashquest.src} alt="FlashQuest" />
              </figure>
              <div>
                <small>Study game</small>
                <h3>FlashQuest</h3>
                <p>
                  FlashQuest turns your class notes into a study game. Upload a PDF or Word document, then answer
                  flashcard questions to win battles.
                </p>
                <p className="tools">Python, PyQt6, Gemini API</p>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener"
                  href="https://devpost.com/software/flashquest"
                >
                  Read on Devpost
                </a>
              </div>
            </article>
          </div>
          <div className="index" data-index="experience" hidden>
            <article className="fullrole">
              <small>Sep 2026 – Present</small>
              <h3>Knight Hacks</h3>
              <em>Software Developer Intern</em>
              <p>Helped 6,000+ Discord members find new computer science jobs.</p>
              <ul>
                <li>Built a tool that posts the dev team’s task updates to Discord within 600 ms.</li>
                <li>Designed the job board’s database for listings, alerts, and applications.</li>
                <li>Automated job searches across 300+ job boards for a Python Discord bot.</li>
                <li>It checks job boards every minute and GitHub feeds every 5 minutes.</li>
              </ul>
            </article>
            <article className="fullrole">
              <small>Jul 2026 – Present</small>
              <h3>Knights Design Interactive</h3>
              <em>Software Engineer Lead</em>
              <p>Led six developers to build a member portal for the club.</p>
              <ul>
                <li>The portal launched in one semester for 300+ members. Active membership grew 35%.</li>
                <li>Set up automatic backups and cut the number of login and data errors in half.</li>
                <li>A shared template and rotating reviewers cut code review rounds in half.</li>
              </ul>
            </article>
            <article className="fullrole">
              <small>Mar 2026 – Present</small>
              <h3>UCF SASE</h3>
              <em>Software Engineer Intern</em>
              <p>Simplified sign-up and event check-in for 700+ club members.</p>
              <ul>
                <li>Members scan a QR code at the door, cutting check-in time by 75%.</li>
                <li>Sign-up took 20% less time with Discord, Google, or email.</li>
                <li>Discord bots send event reminders straight from the club calendar.</li>
              </ul>
            </article>
            <article className="fullrole">
              <small>May – Jul 2026</small>
              <h3>UCF Institute for Simulation &amp; Training</h3>
              <em>Software Engineer Intern</em>
              <p>Built a virtual lab where students can see how radiation travels.</p>
              <ul>
                <li>Students can track three types of radiation from over 10 sources.</li>
                <li>The lab runs at 90 frames per second on a Quest 3 headset.</li>
                <li>The open-source prototype saved ORAU $2,500 per lab setup.</li>
              </ul>
            </article>
          </div>
          <button className="return action">Back to portfolio</button>
        </div>
      </div>
    </section>
  );
}
