"use client";
import dynamic from "next/dynamic";
import {
  Component,
  useRef,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { skills } from "./data";

// Probe once so unsupported browsers never download the 3D bundle.
let supported: boolean | undefined;
function supportsWebGL() {
  if (supported !== undefined) return supported;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    supported = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    supported = false;
  }
  return supported;
}
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Guard extends Component<{ children: ReactNode; fail: () => void }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.broken ? null : this.props.children;
  }
}
export default function Core({ mode }: { mode: string }) {
  const ref = useRef<HTMLDivElement>(null),
    [active, set] = useState(-1),
    [show, enable] = useState(false),
    [loaded, load] = useState(false),
    [failed, fail] = useState(false);
  const ready = useCallback(() => load(true), []),
    stop = useCallback(() => fail(true), []);
  useEffect(() => {
    let visible = false;
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 700px)",
    );
    function update() {
      const enabled =
        visible &&
        !document.hidden &&
        !media.matches &&
        !document.documentElement.hasAttribute("data-still") &&
        navigator.hardwareConcurrency > 2 &&
        supportsWebGL();
      enable(enabled);
      if (!enabled) load(false);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(ref.current!);
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-still"],
    });
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      mo.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  function pick(i: number) {
    set(active === i ? -1 : i);
  }
  const live = show && !failed;
  return (
    <div className={"core " + mode} ref={ref}>
      <div className={"model " + (live && loaded ? "" : "fallback")}>
        {live && (
          <Guard fail={stop}>
            <Scene {...{ mode, ready, fail: stop, pick, selected: active }} />
          </Guard>
        )}
      </div>
      {mode !== "contact" ? (
        <>
          <div
            className="layerKeys"
            role="group"
            aria-label="Inspect system layers"
          >
            {["Frontend", "APIs", "Backend", "Data"].map((s, i) => (
              <button
                key={s}
                className={"pin p" + i}
                aria-pressed={active === i}
                onClick={() => pick(i)}
              >
                <span>0{i + 1}</span>
                {s}
              </button>
            ))}
          </div>
          <div className="caption" aria-live="polite">
            {active < 0 ? (
              <>System Core · Select a layer</>
            ) : (
              <div className="layerInfo">
                <strong>
                  {skills[active][0]} · {skills[active][2]}
                </strong>
                <span>{skills[active][1]}</span>
                <button
                  aria-label="Close layer details"
                  onClick={() => set(-1)}
                >
                  ×
                </button>
              </div>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}
