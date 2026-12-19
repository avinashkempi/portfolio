"use client";
import { ArrowUpRight, Check, Copy, Search, ArrowUp, X } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";
import { portfolioData as data } from "../portfolio";
import { studies } from "../cases";

import { sitePath } from "../lib/site";

const categories = ["all", "enterprise", "personal", "hackathon"] as const;
const projects = [...data.projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured),
);

export function Projects() {
  const [search, query] = useState("");
  const [category, filter] = useState("all");
  const matches = projects.filter((p) =>
    [p.title, p.subtitle, p.company, ...p.techStack]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const list = matches.filter(
    (p) => category === "all" || p.category === category,
  );
  return (
    <section className="section wrap" id="work">
      <h2>Projects</h2>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Project category">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => filter(c)}
            >
              {c}{" "}
              <span>
                {matches.filter((p) => c === "all" || p.category === c).length}
              </span>
            </button>
          ))}
        </div>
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
        </div>
      </div>
      <span className="result-count" role="status">
        {list.length} projects
      </span>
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
      <div className="gallery">
        {list.map((p) => {
          const study = studies.find((s) => s.id === p.id);
          const event = data.hackathons.find((h) => h.projectTitle === p.title);
          return (
            <Link
              className="project"
              key={p.id}
              id={p.id}
              href={"/work/" + p.id}
            >
              {study && (
                <div
                  className="preview"
                  style={{
                    backgroundImage:
                      "url(" + sitePath("/" + study.scene + ".webp") + ")",
                  }}
                />
              )}
              <div className="card-content">
                <div className="card-meta">
                  <span>
                    {p.category}
                    {event && " · " + event.outcome}
                  </span>
                  <span>{p.status}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.subtitle}</p>
                <div className="stack">
                  {p.techStack.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                  {p.techStack.length > 3 && (
                    <span>+{p.techStack.length - 3}</span>
                  )}
                </div>
                <div className="card-link">
                  {study ? "View case study" : "View project"}
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </Link>
          );
        })}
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
      <h2>Let’s connect</h2>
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
