"use client";
import { ArrowUpRight, Check, Copy, Search, ArrowUp, X } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";
import { portfolioData as data } from "../portfolio";
import { studies } from "../cases";

export function History() {
  return (
    <section className="section wrap" id="experience">
      <div className="eyebrow rule">Experience</div>
      <h2>
        Eight years of
        <br />
        <em>increasing ownership.</em>
      </h2>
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
              {studies
                .filter((s) =>
                  job.version === "ops"
                    ? s.scene === "school"
                    : data.projects.find((p) => p.id === s.id)?.company ===
                      job.company,
                )
                .map((s) => (
                  <Link
                    key={s.id}
                    className="text-action"
                    href={"/work/" + s.id}
                  >
                    {s.title} <ArrowUpRight size={16} />
                  </Link>
                ))}
            </div>
          </details>
        ))}
        <details className="inventory">
          <summary>Recognition, certifications &amp; education</summary>
          {data.awardsAndCertifications.map((a) => (
            <div className="inventory-line" key={a.id}>
              <strong>{a.title}</strong>
              <p>{[a.issuer, a.date].filter(Boolean).join(" · ")}</p>
            </div>
          ))}
          {data.education.map((e) => (
            <div key={e.degree} className="inventory-line">
              <strong>
                {e.degree} · {e.field}
              </strong>
              <p>
                {e.institution} · {e.period} · {e.score}
              </p>
            </div>
          ))}
        </details>
      </div>
    </section>
  );
}

export function Archive() {
  const [search, query] = useState("");
  const [category, filter] = useState("all");
  const list = data.projects.filter(
    (p) =>
      !p.featured &&
      (category === "all" || category === p.category) &&
      [p.title, p.subtitle, p.company, ...p.techStack]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <section className="section wrap" id="archive">
      <div className="eyebrow rule">Project archive</div>
      <div className="toolbar">
        <h2>More work</h2>
        <div className="tools">
          <label>
            <Search size={17} />
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects or tools"
              value={search}
              onChange={(e) => query(e.target.value)}
            />
          </label>
          <select
            aria-label="Project category"
            value={category}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="all">All types</option>
            <option value="enterprise">Enterprise</option>
            <option value="personal">Personal</option>
          </select>
        </div>
      </div>
      <div className="rows archive">
        {!list.length && (
          <div className="empty">
            <p>No matching projects.</p>
            <button
              className="pill"
              onClick={() => {
                query("");
                filter("all");
              }}
            >
              Clear filters <X size={16} />
            </button>
          </div>
        )}
        {list.map((p) => (
          <details key={p.id} name="archive">
            <summary>
              <strong>{p.title}</strong>
              <span>{p.category}</span>
              <span>{p.techStack.slice(0, 2).join(" · ")}</span>
              <small>{p.period.split(" ").pop()}</small>
            </summary>
            <div className="row-body">
              <p>{p.summary}</p>
              <ul>
                {p.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="eyebrow">Architecture</div>
              <p>
                {Object.values(p.architecture)
                  .map((nodes) => nodes.join(" + "))
                  .join(" → ")}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact({ resume = "/resume" }: { resume?: string }) {
  const [intent, select] = useState(0);
  const [result, setResult] = useState("");
  const message = data.contactIntents[intent];
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  async function copy() {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      setResult("Copied");
    } catch {
      setResult("Select the address to copy");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(""), 2600);
  }
  return (
    <footer className="wrap" id="contact">
      <div className="eyebrow rule">Get in touch</div>
      <h2>
        Have a difficult problem
        <br /> <em>worth solving?</em>
      </h2>
      <p className="lead">
        I’m open to Forward Deployed Engineering, Applied AI and full-stack
        product opportunities.
      </p>
      <div className="contact-options">
        {data.contactIntents.map((item, i) => (
          <button
            key={item.id}
            aria-pressed={i === intent}
            className="pill"
            onClick={() => select(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="feedback" aria-live="polite">
        {message.replySla}
      </p>
      <div className="actions">
        <a
          className="button primary"
          href={
            "mailto:" +
            data.profile.email +
            "?subject=" +
            encodeURIComponent(message.label)
          }
        >
          Email me <ArrowUpRight size={17} />
        </a>
        {data.profile.socials
          .filter((s) => ["linkedin", "github"].includes(s.icon))
          .map((s) => (
            <a key={s.label} className="text-action" href={s.href}>
              {s.label} <ArrowUpRight size={16} />
            </a>
          ))}
        <a className="text-action" href={resume}>
          Résumé <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="mail">
        {data.profile.email}
        <button aria-label="Copy email" onClick={copy}>
          {result === "Copied" ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <span role="status">{result}</span>
      </div>
      <div className="bottom">
        <span>Avinash Kempi · Bengaluru, India · IST</span>
        <a className="text-action" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
