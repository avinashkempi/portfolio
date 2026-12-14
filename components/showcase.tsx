"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Layers,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { layers, studies, project } from "../cases";
import Visual from "./visual";

export function Assembly() {
  const [selected, select] = useState(-1);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    select(-1);
    trigger.current?.focus();
  }
  return (
    <div
      className={"stage " + (selected >= 0 ? "inspecting" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="plane" />
      <Visual active={selected} onLayer={select} />
      {[0, 1, 2, 3].map((n) => (
        <Plus key={n} size={14} strokeWidth={1} className={"mark mark" + n} />
      ))}
      <button
        className="explore pill"
        ref={trigger}
        aria-controls="layers"
        aria-expanded={selected >= 0}
        onClick={() => (selected < 0 ? select(2) : close())}
      >
        <Layers size={16} />
        {selected < 0 ? "Explore layers" : "Close layers"}
        {selected < 0 ? <Plus size={15} /> : <X size={15} />}
      </button>
      <div id="layers" className="inspect" hidden={selected < 0}>
        {selected >= 0 && (
          <>
            <div className="selector">
              {layers.map((l, i) => (
                <button
                  key={l.name}
                  onClick={() => select(i)}
                  aria-label={l.name}
                  title={l.name}
                  aria-pressed={selected === i}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <strong aria-live="polite">{layers[selected].name}</strong>
            <p>{layers[selected].copy}</p>
            <small>{layers[selected].tech}</small>
          </>
        )}
      </div>
    </div>
  );
}
export function Work() {
  const [current, set] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            set(Number((entry.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    items.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="chapters">
      <div className="project-stage">
        <div className="plane" />
        <Visual scene={studies[current].scene} />
        <div className="pager">
          {studies.map((s, i) => (
            <a
              key={s.id}
              href={"#" + s.id}
              aria-current={i === current ? "step" : undefined}
              aria-label={s.title}
            >
              0{i + 1}
            </a>
          ))}
        </div>
      </div>
      <div className="stories">
        {studies.map((s, i) => {
          const p = project(s.id);
          const link = p.links?.live || p.links?.playStore;
          return (
            <article
              key={s.id}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-index={i}
              id={s.id}
            >
              <div className="mobile-visual">
                <Visual scene={s.scene} />
              </div>
              <div className="eyebrow">
                0{i + 1} / 03 <span>·</span> {s.tag}
              </div>
              <h3>{s.title}</h3>
              <p>{s.intro}</p>
              <div className="stack">
                {p.techStack.slice(0, 4).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="actions">
                <Link className="button" href={"/work/" + s.id}>
                  Explore case study <ArrowRight size={17} />
                </Link>
                {link && (
                  <a
                    className="text-action"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={link}
                  >
                    {p.links?.live ? "Live demo" : "Google Play"}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
export function Capabilities() {
  const [active, select] = useState(0);
  const l = layers[active];
  return (
    <div className="two capabilities">
      <Visual active={active} onLayer={select} />
      <div className="caplist">
        {layers.map((item, index) => (
          <div key={item.name}>
            <button
              aria-expanded={index === active}
              onClick={() => select(index)}
            >
              <small>0{index + 1}</small> {item.name}{" "}
              {index === active ? <ChevronLeft /> : <ChevronRight />}
            </button>
            {index === active && (
              <div className="reveal">
                <p>{l.copy}</p>
                <small>{l.tech}</small>
                <Link
                  className="text-action"
                  href={"/work/" + studies[l.project].id}
                >
                  See {studies[l.project].title}
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
