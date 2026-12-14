import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { project, studies } from "../../../cases";
import Visual from "../../../components/visual";
import Walkthrough from "../../../components/walkthrough";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return studies.map(({ id }) => ({ id }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const study = studies.find((s) => s.id === id);
  return { title: study?.title, description: study?.intro };
}
export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const i = studies.findIndex((s) => s.id === id);
  if (i < 0) notFound();
  const s = studies[i],
    p = project(id),
    next = studies[(i + 1) % studies.length],
    url = p.links?.live || p.links?.playStore;
  return (
    <main id="main" className="wrap study">
      <Link href={"/#" + id} className="text-action">
        <ArrowLeft size={16} /> Selected work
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
          All work
        </Link>
        <Link className="text-action" href={"/work/" + next.id}>
          Next · {next.title} <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
