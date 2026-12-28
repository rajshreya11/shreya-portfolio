import { pageMeta } from "./seo";
export const metadata = pageMeta(
  "/",
  "Shreya Raj | Software Developer — Java, .NET & Angular",
  "Explore Shreya Raj’s Java backend experience at Wolken Software, .NET full-stack work at Infosys and projects built with Angular, ASP.NET Core, Python and SQL.",
);
import { ArrowUpRight, ArrowDown, MapPin, Mail } from "lucide-react";
import {
  availability,
  summary,
  locationText,
  projects,
  skills,
  status,
  email,
} from "./data";
import { PDF, Social, Education, Jobs } from "./Profile";
import { Demo, Flow } from "./Demo";
import Core from "./Core";
import { CopyButton } from "./UI";
export default function Home() {
  return (
    <>
      <div id="intro">
        <Core mode="intro" />
        <section className="hero" id="home">
          <div className="available">
            <i />
            {availability}{" "}
            <span className="location">
              <MapPin size={14} />
              {locationText}
            </span>
          </div>
          <h1>
            SHREYA
            <br />
            RAJ<span>.</span>
          </h1>
          <h2>Software Developer</h2>
          <div className="special">Backend &amp; Full-Stack Development</div>
          <p>
            I build Java APIs that turn service requests into tickets and keep
            records in sync.
          </p>
          <p className="support">{summary}</p>
          <div className="row actions">
            <a href="#work" className="primary btn">
              Explore My Work <ArrowUpRight size={19} />
            </a>
            <PDF />
          </div>
          <Social />
        </section>
        <div className="strip">
          <a href="#about">
            <ArrowDown size={16} /> Explore the architecture
          </a>
          <a href="/recruiter">Recruiter View ↗</a>
        </div>
        <section id="about">
          <small>01 / About me</small>
          <h2>How a request becomes a ticket.</h2>
          <p>
            At Wolken Software, I mapped fields from JSON requests to ticket
            attributes. I used JavaScript and jq to process API responses, then
            worked with Java and JDBC to update MySQL records.
          </p>
          <p>
            I studied Computer Science Engineering in Mandya. At Infosys in
            Mysuru, I built Angular forms and the C# services behind them.
          </p>
          {[
            "11 months · Java backend development",
            "6 months · .NET full-stack development",
            "3 projects · Selected work",
            "2024 · Computer Science graduate",
          ].map((x) => (
            <div className="stat" key={x}>
              <strong>{x.split(" · ")[0]}</strong>
              {x.split(" · ")[1]}
            </div>
          ))}
        </section>
        <section id="experience">
          <small>02 / The journey</small>
          <h2>Work experience.</h2>
          <Jobs />
          <Flow />
        </section>
      </div>
      <section id="work">
        <small>03 / Selected work</small>
        <h2>Projects in practice.</h2>
        {projects.map((p) => (
          <div className="pair" key={p.slug}>
            <div>
              <small>{p.type}</small>
              <h3>{p.title}</h3>
              <p>{p.intro}</p>
              <p className="contribution">{p.work}</p>
              <p className="stack">
                {p.stack.split(" · ").map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </p>
              <a className="btn" href={"/projects/" + p.slug}>
                View Case Study ↗
              </a>
              {p.repo && (
                <a className="ml-4" href={p.repo}>
                  GitHub ↗
                </a>
              )}
            </div>
            <Demo p={p} />
          </div>
        ))}
      </section>
      <section id="skills" className="pair">
        <div>
          <small>04 / Technology</small>
          <h2>My stack, layer by layer.</h2>
          <p className="stackIntro">
            At Wolken I used Java, JDBC and MySQL. In ShoppingKart I connected
            Angular to ASP.NET Core and SQL Server. For transcription I used
            Python, FastAPI and PostgreSQL.
          </p>
          <details>
            <summary>Show all skills</summary>
            {skills.slice(0, 4).map(([title, list, where]) => (
              <p key={title}>
                <strong>
                  {title} · {where}
                </strong>
                <br />
                {list}
              </p>
            ))}
          </details>
          {skills.slice(4).map(([title, list]) => (
            <p key={title}>
              <strong>{title}</strong>
              <br />
              {list}
            </p>
          ))}
        </div>
        <Core mode="skills" />
      </section>
      <section id="foundation">
        <small>05 / Foundation</small>
        <h2>Education &amp; cloud training.</h2>
        <div className="education">
          <Education />
        </div>
      </section>
      <section id="contact" className="pair">
        <div>
          <small>06 / Contact</small>
          <h2>Let’s talk about your team.</h2>
          <p>I’m available for backend and full-stack roles across India.</p>
          <strong>Shreya Raj · Software Developer</strong>
          <p>
            {locationText} · {status}
          </p>
          <a href={"mailto:" + email} className="special">
            {email}
          </a>
          <div className="row my-6">
            <a className="btn primary" href={"mailto:" + email}>
              <Mail size={17} />
              Email Me
            </a>
            <CopyButton />
          </div>
          <Social />
          <PDF />
        </div>
        <Core mode="contact" />
      </section>
    </>
  );
}
