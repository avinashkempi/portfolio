import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  BrainCircuit,
  PanelsTopLeft,
  Server,
  Database,
  Cloud,
} from "lucide-react";
import { existsSync } from "node:fs";
import { Assembly } from "../components/showcase";
import { finalists } from "../cases";
import { portfolioData as data } from "../portfolio";
import { Projects, Contact } from "../components/details";
import { sitePath } from "../lib/site";
import Link from "next/link";

const skills = [
  [BrainCircuit, "AI & agents", "LangChain · Groq API · MCP"],
  [PanelsTopLeft, "Web & mobile", "React · React Native · TypeScript"],
  [Server, "Backend", "Node.js · Express · Python"],
  [Database, "Data", "MongoDB · PostgreSQL"],
  [Cloud, "Cloud", "AWS · Firebase · Render"],
] as const;

export default function Home() {
  const { profile } = data;
  const resume = sitePath(
    existsSync("public" + profile.resumeUrl) ? profile.resumeUrl : "/resume",
  );
  return (
    <main id="main" className="home">
      <div id="top" />
      <section className="hero wrap">
        <div className="intro">
          <div className="eyebrow name">
            <i />
            {profile.name}
          </div>
          <h1>
            Full-Stack <em>AI Engineer</em>
          </h1>
          <p>
            I build AI agents and enterprise software as a Forward Deployed
            Engineer, plus mobile apps for two school campuses I help run.
          </p>
          <div className="location">
            <MapPin size={15} />
            {profile.location}
            <span>·</span>Senior Consultant at Deloitte
          </div>
          <div className="actions">
            <a className="button primary" href="#work">
              View projects <ArrowDown size={17} />
            </a>
            <a className="text-action" href={resume}>
              Résumé <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <Assembly />
      </section>
      <div className="metrics wrap">
        {[
          ["8", "+", "Years in engineering", "experience"],
          [data.projects.length, "", "Projects", "work"],
          [finalists.length, "", "Hackathon finals", "hackathons"],
          ["3", "×", "Extra-Miler awards", "recognition"],
        ].map(([n, v, label, id]) => (
          <a key={label} href={"#" + id}>
            <strong>
              {n}
              <em>{v}</em>
            </strong>
            {label}
          </a>
        ))}
      </div>
      <section className="wrap section" id="experience">
        <h2>Skills &amp; experience</h2>
        <div className="skills">
          {skills.map(([Icon, title, tech]) => (
            <div key={title}>
              <Icon aria-hidden size={21} />
              <h3>{title}</h3>
              <p>{tech}</p>
            </div>
          ))}
        </div>
        <details className="inventory">
          <summary>All technical skills</summary>
          {Object.entries(data.techStack.categories).map(([key, list]) => (
            <div className="inventory-line" key={key}>
              <strong>
                {key
                  .replace(/[A-Z]/g, (m) => " " + m.toLowerCase())
                  .replace("ai ", "AI ")}
              </strong>
              <p>{list.join(" · ")}</p>
            </div>
          ))}
        </details>
        <div className="rows">
          {data.experience.map((job) => (
            <details key={job.version} name="experience">
              <summary>
                <small>{job.period}</small>
                <strong>
                  {job.version === "ops" ? "SGV School" : job.company}
                </strong>
                <span>{job.role}</span>
              </summary>
              <div className="row-body">
                <p>{job.summary}</p>
                <ul>
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="stack">
                  {job.techStack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {data.projects
                  .filter((p) =>
                    job.version === "ops"
                      ? p.company === "Personal / SGV School"
                      : p.company === job.company,
                  )
                  .map((p) => (
                    <Link
                      key={p.id}
                      className="text-action"
                      href={"/work/" + p.id}
                    >
                      {p.title}
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
              </div>
            </details>
          ))}
        </div>
      </section>
      <Projects />
      <section className="section wrap" id="recognition">
        <h2>Recognition &amp; education</h2>
        <div className="credentials">
          <div id="hackathons">
            <h3>Hackathons</h3>
            {data.hackathons.map((h) => (
              <details key={h.id}>
                <summary>
                  {h.name}
                  <small>{[h.badge, h.date].filter(Boolean).join(" · ")}</small>
                </summary>
                <p>{h.description}</p>
                {h.projectUrl && (
                  <a className="text-action" href={h.projectUrl}>
                    Launch {h.projectTitle} <ArrowUpRight size={16} />
                  </a>
                )}
              </details>
            ))}
          </div>
          <div>
            <h3>Awards, credentials &amp; education</h3>
            {data.awardsAndCertifications.map((a) => (
              <details key={a.id}>
                <summary>
                  {a.title}
                  <small>
                    {[a.issuer, a.date].filter(Boolean).join(" · ")}
                  </small>
                </summary>
                <p>{a.description}</p>
              </details>
            ))}
            {data.education.map((e) => (
              <div className="degree" key={e.degree}>
                {e.degree} · {e.field}
                <small>
                  {e.institution} · {e.period} · {e.score}
                </small>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact resume={resume} />
    </main>
  );
}
