import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { existsSync } from "node:fs";
import { Assembly, Work, Capabilities } from "../components/showcase";
import { competitors, finalists } from "../cases";
import { portfolioData as data } from "../portfolio";
import { Archive, Contact, History } from "../components/details";
import { sitePath } from "../lib/site";

export default function Home() {
  const profile = data.profile;
  const resume = existsSync("public" + profile.resumeUrl)
    ? profile.resumeUrl
    : sitePath("/resume");
  return (
    <main id="main">
      <div id="top" />
      <section className="hero wrap">
        <div className="intro">
          <div className="eyebrow name">
            <i /> Avinash Kempi
          </div>
          <h1>
            I build AI
            <br /> products that 
            <br />
            <em>ship.</em>
          </h1>
          <p>
            Full-Stack AI Engineer &amp; Forward Deployed Engineer turning
            complex problems into production software.
          </p>
          <div className="actions">
            <a href="#work" className="button primary">
              Explore my work <ArrowDown size={18} />
            </a>
            <a href={resume} className="text-action">
              Résumé <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="location">
            <MapPin size={15} />
            {profile.location} <span>·</span> Senior Consultant at Deloitte
          </div>
        </div>
        <Assembly />
      </section>
      <div className="metrics wrap">
        {[
          ["8", "+", "Years in engineering", "experience"],
          ["500", "+", "Production app users", "sgv-school-app"],
          [
            String(finalists.length),
            "/" + competitors.length,
            "Hackathon finalist",
            "hackathons",
          ],
          ["3", "×", "Extra-Miler awards", "experience"],
        ].map(([n, v, label, where]) => (
          <a key={label} href={"#" + where}>
            <strong>
              {n}
              <em>{v}</em>
            </strong>
            {label}
          </a>
        ))}
      </div>
      <section className="section wrap" id="work">
        <div className="eyebrow rule">Selected work</div>
        <h2>
          From the first conversation
          <br /> to <em>production.</em>
        </h2>
        <Work />
      </section>
      <section className="section wrap" id="about">
        <div className="eyebrow rule">About &amp; capabilities</div>
        <h2>
          I work across the
          <br /> <em>entire system.</em>
        </h2>
        <p className="lead">
          I’m Avinash, a full-stack engineer based in Bengaluru. At Deloitte I
          build enterprise applications and AI agents. I also help run two
          school campuses, where I build and support the software we use every
          day.
        </p>
        <Capabilities />
        <details className="inventory">
          <summary>Technical inventory</summary>
          {Object.entries(data.techStack.categories).map(([key, list]) => (
            <div className="inventory-line" key={key}>
              <strong>
                {key.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}
              </strong>
              <p>{list.join(" · ")}</p>
            </div>
          ))}
        </details>
      </section>
      <section className="wrap section" id="hackathons">
        <div className="eyebrow rule">Hackathons</div>
        <div className="two contests">
          <div>
            <h2>
              Two entries.
              <br />
              Two finals.
            </h2>
            <div className="ratio">
              {finalists.length}
              <em>/{competitors.length}</em>
            </div>
            <p>
              {Math.round((finalists.length / competitors.length) * 100)}%
              finalist rate
            </p>
          </div>
          <div>
            {data.hackathons.map((h) => (
              <article key={h.id}>
                <div className="eyebrow">
                  {h.date} {h.date && " · "}
                  {h.badge}
                </div>
                <h3>{h.name}</h3>
                <p>{h.description}</p>
                {h.projectUrl && (
                  <a href={h.projectUrl} className="text-action">
                    Launch {h.projectTitle} <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <History />
      <Archive />
      <Contact resume={resume} />
    </main>
  );
}
