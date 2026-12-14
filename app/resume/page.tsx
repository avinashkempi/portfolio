import { portfolioData as data } from "../../portfolio";
import { studies, project } from "../../cases";
import Link from "next/link";
import { Print } from "./print";

export const metadata = { title: "Résumé" };
export default function Resume() {
  return (
    <main id="main" className="resume wrap">
      <Print />
      <h1>{data.profile.name}</h1>
      <p>Full-Stack AI Engineer · Forward Deployed Engineer</p>
      <p>
        {data.profile.location} ·{" "}
        <a href={"mailto:" + data.profile.email}>{data.profile.email}</a> ·{" "}
        <a href={data.profile.socials[0].href}>LinkedIn</a>
      </p>
      <h2>Profile</h2>
      <p>{data.about.paragraphs[0]}</p>
      <h2>Selected work</h2>
      {studies.map((s) => (
        <article key={s.id}>
          <h3>
            <Link href={"/work/" + s.id}>{s.title}</Link> ·{" "}
            {project(s.id).period}
          </h3>
          <p>
            {s.intro} {s.outcome}
          </p>
        </article>
      ))}
      <h2>Experience</h2>
      {data.experience.map((e) => (
        <article key={e.version}>
          <h3>
            {e.company} · {e.role}
          </h3>
          <p>{e.period}</p>
          <ul>
            {e.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </article>
      ))}
      <h2>Skills</h2>
      <p>{data.techStack.peerNote}</p>
      <h2>Credentials</h2>
      {data.awardsAndCertifications
        .filter((a) => a.type !== "leadership")
        .map((a) => (
          <p key={a.id}>
            {a.title} · {a.issuer} {a.date}
          </p>
        ))}
      {data.education.map((e) => (
        <p key={e.degree}>
          {e.degree}, {e.field} · {e.institution} · {e.period}
        </p>
      ))}
    </main>
  );
}
