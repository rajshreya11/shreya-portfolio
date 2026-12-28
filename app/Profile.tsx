import { email, github, linkedin, resume, jobs, education } from "./data";
import { Mail, Download } from "lucide-react";
export function PDF() {
  return (
    <a className="btn" download href={resume}>
      Download Resume <Download size={17} />
    </a>
  );
}
export function Social() {
  return (
    <div className="social row">
      <a href={github}>
        <svg viewBox="0 0 24 24" width="20" fill="currentColor">
          <path d="M12 1a11 11 0 00-3.5 21.4c.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a11 11 0 015.6 0C17 5.1 18 5.4 18 5.4c.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.4.8 1 .8 2v3c0 .3.2.6.8.5A11 11 0 0012 1" />
        </svg>
        GitHub
      </a>
      <a href={linkedin}>
        <b aria-hidden="true" className="in">
          in
        </b>{" "}
        LinkedIn
      </a>
      <a href={"mailto:" + email}>
        <Mail size={19} />
        Email
      </a>
    </div>
  );
}
export function Jobs() {
  return [...jobs].reverse().map(([cat, name, role, date, text]) => (
    <article key={name}>
      <small>{cat}</small>
      <h3>{name}</h3>
      <strong>{role}</strong>
      <p>{date}</p>
      <ul className="duties">
        {text.split(/(?<=\.) (?=[A-Z])/).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {name === "Wolken Software Pvt. Ltd." && (
        <details>
          <summary>Simplified conceptual ITSM workflow</summary>Service request
          → API integration → JSON processing → Business logic → Database
          operations → Ticket creation
        </details>
      )}
    </article>
  ));
}
export function Education() {
  return (
    <>
      <div>
        <h3>{education[0]}</h3>
        <p>{education[1]}</p>
      </div>
      <div>
        <h3>{education[2]}</h3>
        <p>{education[3]}</p>
      </div>
    </>
  );
}
