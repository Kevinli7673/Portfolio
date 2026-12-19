import rescuebot from "@/assets/Rescuebot.jpg";
import mimir from "@/assets/Mimir.jpg";
import crisisNet from "@/assets/Crisis-net.png";
import vigil from "@/assets/Vigil.png";
import flashquest from "@/assets/Flashquest.png";

export function ProjectIndex({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <>
      <article className="projectRow">
        <figure className="thumb t0">
          <img loading="lazy" src={rescuebot.src} alt="Rescuebot" />
        </figure>
        <div>
          <small>Search and rescue</small>
          <Heading>Rescuebot</Heading>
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
          <Heading>Mimir</Heading>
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
          <Heading>Fleurish</Heading>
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
          <Heading>CrisisNet</Heading>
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
          <Heading>Vigil</Heading>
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
          <Heading>FlashQuest</Heading>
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
    </>
  );
}

export function ExperienceIndex({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <>
      <article className="fullrole">
        <small>Sep 2026 – Present</small>
        <Heading>Knight Hacks</Heading>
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
        <Heading>Knights Design Interactive</Heading>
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
        <Heading>UCF SASE</Heading>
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
        <Heading>UCF Institute for Simulation &amp; Training</Heading>
        <em>Software Engineer Intern</em>
        <p>Built a virtual lab where students can see how radiation travels.</p>
        <ul>
          <li>Students can track three types of radiation from over 10 sources.</li>
          <li>The lab runs at 90 frames per second on a Quest 3 headset.</li>
          <li>The open-source prototype saved ORAU $2,500 per lab setup.</li>
        </ul>
      </article>
    </>
  );
}
