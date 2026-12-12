import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Pointer coordinates stay outside React so movement never rerenders page content. */
export function usePointerGlow() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (!media.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
        el.classList.add("pointer-active");
      });
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      el.classList.remove("pointer-active");
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", clear);
      media.removeEventListener("change", clear);
    };
  }, []);
  return ref;
}

export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-status-border bg-status px-3 py-1 font-mono text-xs font-medium text-status-foreground">
      <span className="pulse-dot size-1.5 rounded-full bg-status-foreground" />
      {children}
    </span>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-tag-border bg-tag px-3 py-1 font-mono text-xs font-medium text-tag-foreground", className)}>
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">{children}</p>;
}

export function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div data-reveal className="mb-10 max-w-2xl space-y-3">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {body && <p className="text-muted-foreground">{body}</p>}
    </div>
  );
}

type MagneticProps = { variant?: "primary" | "ghost"; strength?: number; href?: string; children: ReactNode; className?: string } & Omit<ComponentProps<"a">, "href" | "children" | "className">;

export function MagneticLink({ variant = "primary", strength = 6, href, children, className, ...rest }: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.translate = `${x * strength}px ${y * strength}px`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.translate = "0px 0px";
      }}
      className={cn(
        "inline-flex h-11 select-none items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-[translate,box-shadow,background-color,border-color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "primary"
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-cta)] hover:bg-primary-glow"
          : "border border-border bg-card text-foreground hover:border-border-strong",
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Measures the active child of a container so an indicator can slide to it. */
export function useIndicator(active: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ left: number; width: number; top: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const el = root.querySelector<HTMLElement>(`[data-key="${active}"]`);
      if (!el) return setBox(null);
      setBox({ left: el.offsetLeft, width: el.offsetWidth, top: el.offsetTop, height: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [active]);
  return { ref, box };
}

export function SlidingPills<T extends string>({
  items,
  active,
  onSelect,
  label,
}: {
  items: readonly { id: T; label: string }[];
  active: T;
  onSelect: (id: T) => void;
  label: string;
}) {
  const { ref, box } = useIndicator(active);
  return (
    <div ref={ref} role="tablist" aria-label={label} className="relative inline-flex flex-wrap rounded-full border border-border bg-card p-1">
      {box && (
        <span
          aria-hidden
          className="absolute rounded-full bg-primary transition-all duration-500 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
          style={{ left: box.left, width: box.width, top: box.top, height: box.height }}
        />
      )}
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button
            key={it.id}
            data-key={it.id}
            role="tab"
            aria-selected={on}
            onClick={() => onSelect(it.id)}
            className={cn("relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors", on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

export function Wave({ className }: { className?: string }) {
  const d = "M0,60 C150,20 300,100 450,60 C600,20 750,100 900,60 C1050,20 1200,100 1350,60 C1500,20 1650,100 1800,60 L1800,160 L0,160 Z";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute -inset-x-[50vw] -z-0 overflow-hidden opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_70%,transparent)]", className)}>
      <svg viewBox="0 0 1800 160" preserveAspectRatio="none" className="wave-drift h-40 w-[200%]">
        <path d={d} fill="var(--wave)" opacity="0.5" />
        <path d={d} fill="var(--wave)" opacity="0.35" transform="translate(900 0)" />
      </svg>
    </div>
  );
}
