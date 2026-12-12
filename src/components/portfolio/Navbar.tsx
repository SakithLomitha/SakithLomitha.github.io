import { useEffect, useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { profile, sections } from "@/lib/portfolio-content";
import { cn } from "@/lib/utils";
import { useIndicator } from "./primitives";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const { ref, box } = useIndicator(active);

  useEffect(() => {
    let lockUntil = 0;
    const update = () => {
      if (Date.now() < lockUntil) return;
      const line = 120;
      let current = "";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = sections[sections.length - 1]?.id ?? current;
      setActive(current);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (id === undefined) return;
      setActive(sections.some((s) => s.id === id) ? id : "");
      lockUntil = Date.now() + 900;
      window.setTimeout(update, 950);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto grid h-16 max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex min-w-0 items-center gap-2 font-mono text-sm font-semibold text-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary-glow" />
          <span className="truncate">{profile.handle}</span>
        </a>

        <div ref={ref} className="relative hidden items-center gap-1 md:flex">
          {box && (
            <span
              aria-hidden
              className="absolute rounded-full border border-tag-border bg-tag transition-all duration-500 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
              style={{ left: box.left, width: box.width, top: box.top, height: box.height }}
            />
          )}
          {sections.map((s) => (
            <a
              key={s.id}
              data-key={s.id}
              href={`#${s.id}`}
              className={cn("relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors", active === s.id ? "text-tag-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2">
          <a href="#contact" className="hidden h-9 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow sm:inline-flex">
            Contact
          </a>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid size-9 place-items-center rounded-lg border border-border text-foreground md:hidden">
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-6">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className={cn("rounded-xl border px-4 py-3 text-base font-medium", active === s.id ? "border-tag-border bg-tag text-tag-foreground" : "border-border bg-card text-foreground")}>
                {s.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
