"use client";
import dynamic from "next/dynamic";
import {
  Component,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Scene } from "../cases";
import { sitePath } from "../lib/site";

const Engine = dynamic(() => import("./engine"), { ssr: false });
class Boundary extends Component<
  { children: ReactNode; reset: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.reset();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

let support: boolean | undefined;
function hardware() {
  if (support === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    support = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return support;
}
export default function Visual({
  active = -1,
  scene,
  onLayer,
}: {
  active?: number;
  scene?: Scene;
  onLayer?: (index: number) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const ready = useCallback(() => setLoaded(true), []);
  useEffect(() => {
    const el = ref.current!;
    const reset = () => setLoaded(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          reset();
          setMounted(false);
        } else if (
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          hardware()
        )
          setMounted(true);
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    el.addEventListener("webglcontextlost", reset, true);
    return () => {
      observer.disconnect();
      el.removeEventListener("webglcontextlost", reset, true);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className={
        "visual " + (loaded ? "loaded" : "") + (onLayer ? " selectable" : "")
      }
    >
      <div
        className="poster"
        style={{
          backgroundImage: `url(${sitePath("/" + (scene || "assembly") + ".webp")})`,
        }}
      />
      <div className="renderer">
        {mounted && (
          <Boundary reset={() => setLoaded(false)}>
            <Engine
              onLayer={onLayer}
              active={active}
              scene={scene}
              ready={ready}
            />
          </Boundary>
        )}
      </div>
    </div>
  );
}
