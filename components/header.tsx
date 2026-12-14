"use client";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header({ resume }: { resume: string }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const path = usePathname();
  useEffect(() => {
    setOpen(false);
    function scroll() {
      const list = ["work", "about", "experience", "contact"];
      setSection(
        path === "/"
          ? (list
              .filter(
                (key) =>
                  (document.getElementById(key)?.getBoundingClientRect().top ??
                    Infinity) <
                  innerHeight * 0.4,
              )
              .pop() ?? "")
          : path.startsWith("/work/")
            ? "work"
            : "",
      );
    }
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", close);
    };
  }, [path]);
  return (
    <header className="header">
      <div
        className="wrap navigation"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Link className="brand" href="/#top" aria-label="Avinash Kempi home">
          <svg viewBox="0 0 60 32" width="55" aria-hidden>
            <path
              fill="currentColor"
              d="M0 30 14 2h7l14 28h-8L17.5 10 8 30Zm26-28h7v11L45 2h9L39 16l14 14h-9L26 12Z"
            />
            <circle cx="56" cy="27" r="3.1" fill="var(--lilac)" />
          </svg>
        </Link>
        <nav id="nav" className={open ? "open" : ""}>
          {["Work", "About", "Experience"].map((label) => (
            <Link
              key={label}
              aria-current={
                section === label.toLowerCase() ? "location" : undefined
              }
              href={"/#" + label.toLowerCase()}
            >
              {label}
            </Link>
          ))}
          <a href={resume} className="mobile-only">
            Résumé
          </a>
        </nav>
        <Link className="pill talk" href="/#contact">
          Let’s talk <ArrowUpRight size={17} />
        </Link>
        <button
          className="mobile-only menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
