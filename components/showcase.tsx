"use client";
import { useState, useRef } from "react";
import { Layers, Plus, X } from "lucide-react";
import { layers } from "../cases";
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
