"use client";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  AudioLines,
  Workflow,
  BrainCircuit,
  Database,
  Smartphone,
  Server,
  BellRing,
  Monitor,
  Check,
  BookOpen,
  CalendarDays,
} from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { Study, Scene } from "../cases";

const icons = {
  voice: [AudioLines, Workflow, BrainCircuit, Database],
  school: [Smartphone, Server, Database, BellRing],
  factory: [Monitor, Server, Database],
};
const modules = ["Attendance", "Fees", "Exams", "Vibes"];
function Product({ scene, index }: { scene: Scene; index: number }) {
  if (scene === "voice")
    return (
      <div className="brief-demo">
        <div className="wave" aria-hidden>
          {Array.from({ length: 62 }, (_, j) => (
            <i
              key={j}
              style={{
                height:
                  Math.round(
                    7 + Math.sin(j / 4) ** 2 * (24 + Math.cos(j) * 19),
                  ) + "px",
              }}
            />
          ))}
        </div>
        {index === 0 ? (
          <blockquote>
            “We need a landing page for our launch next Friday. People should be
            able to join a waitlist.”
          </blockquote>
        ) : index === 1 ? (
          <div className="extract">
            <span>“landing page”</span>
            <span>“next Friday”</span>
            <span>“join a waitlist”</span>
          </div>
        ) : index === 2 ? (
          <blockquote>
            A landing page with waitlist registration, due next Friday.
          </blockquote>
        ) : (
          <dl>
            {[
              ["Deliverable", "Landing page"],
              ["Feature", "Waitlist registration"],
              ["Deadline", "Next Friday"],
              ["Budget", "Unspecified"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    );
  if (scene === "school")
    return (
      <div className="phone">
        <div className="brandline">
          <BookOpen size={18} />
          SGV School
        </div>
        <h4>{modules[index]}</h4>
        {index === 0 && (
          <>
            <CalendarDays size={30} />
            <strong>Class 8 · A</strong>
            <span>Attendance recorded</span>
            <b>28 / 30 present</b>
          </>
        )}
        {index === 1 && (
          <>
            <small>Term 1</small>
            <strong>Tuition fees</strong>
            <b>
              <Check size={16} /> Payment received
            </b>
          </>
        )}
        {index === 2 && (
          <>
            <small>Term report</small>
            <strong>Mathematics · 88</strong>
            <strong>Science · 92</strong>
            <strong>English · 84</strong>
          </>
        )}
        {index === 3 && (
          <>
            <small>Campus news</small>
            <strong>Science exhibition</strong>
            <span>
              Visit the exhibition hall on Friday to see student projects.
            </span>
          </>
        )}
      </div>
    );
  return (
    <div className="ticket">
      <small>UNIT 02 / ISSUE 014</small>
      <h4>Inspection pending</h4>
      {["Issue reported", "Team assigned", "Status updated"].map((text, i) => (
        <div key={text} className={index >= i ? "done" : ""}>
          <i>{index >= i && <Check size={15} />}</i>
          {text}
        </div>
      ))}
    </div>
  );
}

function Diagram({
  study,
  index,
  select,
}: {
  study: Study;
  index: number;
  select: (i: number) => void;
}) {
  return (
    <div className={"diagram " + study.scene}>
      {study.steps.map((step, i) => {
        const Icon = icons[study.scene][i];
        return (
          <button
            key={step.name}
            onClick={() => select(i)}
            aria-pressed={index === i}
          >
            <Icon size={21} strokeWidth={1.6} />
            <span>{step.tech}</span>
          </button>
        );
      })}
    </div>
  );
}
const text = [
  "Staff can check attendance for a class from a phone.",
  "A payment status shows whether a term fee has been received.",
  "The exam module brings subject scores together in a single report.",
  "A campus feed shares events and activities with the school community.",
];
export default function Walkthrough({ study: s }: { study: Study }) {
  const [architecture, setView] = useState(false);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    function read() {
      const match = location.hash.match(/^#(system|product)-(\d+)$/);
      if (
        match &&
        Number(match[2]) >= 1 &&
        Number(match[2]) <= s.steps.length
      ) {
        setView(match[1] === "system");
        setIndex(Number(match[2]) - 1);
        document
          .getElementById("walkthrough")
          ?.scrollIntoView({ behavior: "instant" });
      }
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [s]);
  function change(i: number, system = architecture) {
    setView(system);
    setIndex(i);
    window.history.replaceState(
      window.history.state,
      "",
      "#" + (system ? "system" : "product") + "-" + (i + 1),
    );
  }
  const school = s.scene === "school" && !architecture;
  const step = s.steps[index];
  const last = index === s.steps.length - 1;
  return (
    <section id="walkthrough">
      <div className="toolbar">
        <h2>Inside the system</h2>
        <div className="switcher">
          {["Product", "Architecture"].map((v, i) => (
            <button
              key={v}
              aria-pressed={Boolean(i) === architecture}
              onClick={() => change(index, Boolean(i))}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="walk-grid">
        <div className="demo">
          <small>
            {architecture ? "System overview" : "Illustrative example"}
          </small>
          {architecture ? (
            <Diagram study={s} index={index} select={change} />
          ) : (
            <LazyMotion features={domAnimation}>
              <m.div
                className="demo-content"
                key={index}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Product scene={s.scene} index={index} />
              </m.div>
            </LazyMotion>
          )}
        </div>
        <div className="guided">
          <div>
            {s.steps.map((st, i) => (
              <button
                key={st.name}
                aria-pressed={i === index}
                onClick={() => change(i)}
              >
                <small>0{i + 1}</small>
                {school ? modules[i] : st.name}
              </button>
            ))}
          </div>
          <div className="caption" aria-live="polite">
            <p>{school ? text[index] : step.copy}</p>
            <small>{school ? s.steps[0].tech : step.tech}</small>
          </div>
          <div className="controls">
            <button
              aria-label="Previous stage"
              disabled={!index}
              className="pill"
              onClick={() => change(index - 1)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              className="pill"
              onClick={() => change(last ? 0 : index + 1)}
            >
              {last ? "Replay" : "Next"}
              {last ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
