import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { portfolioData as data } from "../../../portfolio";
import { studies } from "../../../cases";
import Visual from "../../../components/visual";
import Walkthrough from "../../../components/walkthrough";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return data.projects.map(({ id }) => ({ id }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const study = studies.find((s) => s.id === id);
  const p = data.projects.find((p) => p.id === id);
  return {
    title: study?.title ?? p?.title,
    description: study?.intro ?? p?.summary,
  };
}
export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const i = studies.findIndex((s) => s.id === id);
  const p = data.projects.find((p) => p.id === id);
  if (!p) notFound();
  if (i < 0)
    return (
      <main id="main" className="wrap study project-detail">
        <Link href="/#work" className="text-action">
          <ArrowLeft size={16} />
          All projects
        </Link>
        <div className="eyebrow">
          {p.company} · {p.period} · {p.status}
        </div>
        <h1>{p.title}</h1>
        <p>{p.summary}</p>
        <div className="stack">
          {p.techStack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {Object.entries(p.links ?? {}).map(([type, url]) => (
          <a className="text-action" href={url} key={type}>
            {type === "playStore"
              ? "Google Play"
              : type === "github"
                ? "GitHub"
                : "Live demo"}
            <ArrowUpRight size={16} />
          </a>
        ))}
        <section className="two brief">
          <div>
            <h3>Impact</h3>
            <ul>
              {p.impact.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Architecture</h3>
            {Object.entries(p.architecture).map(([key, values]) => (
              <div key={key}>
                <small className="eyebrow">{key}</small>
                <p>{values.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  const s = studies[i],
    next = studies[(i + 1) % studies.length],
    url = p.links?.live || p.links?.playStore;
  return (
    <main id="main" className="wrap study">
      <Link href={"/#" + id} className="text-action">
        <ArrowLeft size={16} /> Projects
      </Link>
      <div className="study-cover two">
        <div>
          <div className="eyebrow">
            {s.title} / {p.status}
          </div>
          <h1>{s.headline}</h1>
          <p>{s.intro}</p>
          <div className="actions">
            <a className="button primary" href="#walkthrough">
              Explore the system <ArrowRight size={17} />
            </a>
            {url && (
              <a
                className="text-action"
                href={url}
                rel="noopener noreferrer"
                target="_blank"
              >
                {p.links?.live ? "Live demo" : "Google Play"}{" "}
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
        <div className="cover-art">
          <div className="plane" />
          <Visual scene={s.scene} />
        </div>
      </div>
      <section className="two brief">
        <div>
          <h3>The problem</h3>
          <p>{s.problem}</p>
        </div>
        <div>
          <h3>My ownership</h3>
          <p>{s.ownership}</p>
        </div>
      </section>
      <Walkthrough study={s} />
      <section className="decisions">
        <div className="eyebrow rule">Engineering decisions</div>
        <div className="two">
          {s.decisions.map(([title, copy]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <div className="stack">
          {p.techStack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <section className="outcome">
        <div className="eyebrow rule">Outcome</div>
        <h2>{s.outcome}</h2>
      </section>
      <div className="bottom">
        <Link className="text-action" href="/#work">
          <ArrowLeft size={17} />
          All projects
        </Link>
        <Link className="text-action" href={"/work/" + next.id}>
          Next · {next.title} <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
