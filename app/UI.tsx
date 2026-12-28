"use client";
import { useState, useEffect, useRef } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Sun, Moon, Menu, Download, Copy, Command } from "lucide-react";
import { animate } from "motion/mini";
import { email, resume, linkedin, github } from "./data";
export function CopyButton({ value = email }: { value?: string }) {
  const [msg, set] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <button
      aria-live="polite"
      className={msg === "Copied" ? "success" : msg ? "failure" : ""}
      disabled={!value.trim()}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select and copy manually");
        }
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => set(""), 3000);
      }}
    >
      <Copy size={16} />
      {msg || (value === email ? "Copy email" : "Copy transcript")}
    </button>
  );
}
function Bar() {
  const { resolvedTheme, setTheme } = useTheme(),
    [still, set] = useState(false),
    [active, mark] = useState(""),
    ref = useRef<HTMLDialogElement>(null);
  function toggle() {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  }
  function reduce(v: boolean) {
    document.documentElement.toggleAttribute("data-still", v);
    try {
      localStorage.still = String(v);
    } catch {
      /* Preference lasts for this page when storage is blocked. */
    }
    set(v);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        ref.current?.showModal();
      }
    }
    function scroll() {
      document.documentElement.style.setProperty(
        "--progress",
        (scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight)) *
          100 +
          "%",
      );
      mark(
        Array.from(document.querySelectorAll("section[id]:not(#foundation)"))
          .filter((x) => x.getBoundingClientRect().top < innerHeight * 0.45)
          .at(-1)?.id || "",
      );
    }
    scroll();
    const frame = requestAnimationFrame(() => {
      try {
        reduce(localStorage.still === "true");
      } catch {
        reduce(false);
      }
    });
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);
  const links = ["About", "Experience", "Work", "Skills", "Contact"].map(
    (x) => (
      <a
        key={x}
        aria-current={active === x.toLowerCase() ? "location" : undefined}
        href={"/#" + x.toLowerCase()}
      >
        {x}
      </a>
    ),
  );
  const pdf = (
    <a className="btn" download href={resume}>
      Resume <Download size={16} />
    </a>
  );
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <nav>
          <Link className="logo" aria-label="Shreya Raj home" href="/#top" />
          <div className="links">{links}</div>
          <div className="row">
            <button
              aria-label="Toggle theme"
              title="Toggle theme"
              onClick={toggle}
            >
              <Sun className="sun" />
              <Moon className="moon" />
            </button>
            {pdf}
            <button
              onPointerDown={(e) => {
                if (
                  !still &&
                  !matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  animate(
                    e.currentTarget,
                    { opacity: [0.55, 1] },
                    { duration: 0.18 },
                  );
              }}
              aria-label="Menu and commands"
              title="Commands (Ctrl or Cmd + K)"
              aria-haspopup="dialog"
              aria-keyshortcuts="Control+k Meta+k"
              onClick={() => ref.current?.showModal()}
            >
              <Command className="desktop" size={17} />
              <Menu className="mobile" />
            </button>
          </div>
        </nav>
      </header>
      <dialog
        ref={ref}
        aria-label="Menu and commands"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) ref.current?.close();
        }}
      >
        <button className="float-right" onClick={() => ref.current?.close()}>
          Close ×
        </button>
        <small>Commands · Ctrl / ⌘ K</small>
        {links}
        <a href="/recruiter">Recruiter View</a>
        <a href={github}>GitHub</a>
        <a href={linkedin}>LinkedIn</a>
        <CopyButton />
        {pdf}
        <button onClick={toggle}>Toggle theme</button>
        <button aria-pressed={still} onClick={() => reduce(!still)}>
          {still ? "Restore motion" : "Reduce motion"}
        </button>
        <Link href="/#top">Back to top ↑</Link>
      </dialog>
    </>
  );
}
export default function UI() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Bar />
    </ThemeProvider>
  );
}

import Link from "next/link";
