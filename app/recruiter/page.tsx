import { summary, status, email, projects, locationText } from "../data";
import { PDF, Social, Jobs, Education } from "../Profile";
import { pageMeta } from "../seo";
export const metadata = pageMeta(
  "/recruiter",
  "Shreya Raj | Recruiter View",
  summary,
);
export default function Page() {
  return (
    <section className="reader recruiter">
      <small>Recruiter view</small>
      <h1>Shreya Raj</h1>
      <strong>Software Developer · Backend &amp; Full-Stack</strong>
      <p>{summary}</p>
      <p>
        {locationText} · {status}
      </p>
      <a href={"mailto:" + email}>{email}</a>
      <p>
        Java · JDBC · REST and SOAP APIs · C# · ASP.NET Core · Entity Framework
        Core · Angular · TypeScript · MySQL · SQL Server · Python · FastAPI
      </p>
      <Social />
      <PDF />
      <h2>Work experience</h2>
      <Jobs />
      <h2>Selected work</h2>
      {projects.map((p) => (
        <p key={p.slug}>
          <a href={"/projects/" + p.slug}>{p.title} ↗</a> — {p.work}
        </p>
      ))}
      <h2>Education and internship</h2>
      <Education />
    </section>
  );
}
