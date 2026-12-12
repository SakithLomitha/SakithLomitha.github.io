import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUp, Check, Copy, Github, Linkedin, Mail, Scale } from "lucide-react";
import { about, advisories, highlights, profile, sections, services, steps, timeline, tools, workPrinciples, type Advisory } from "@/lib/portfolio-content";
import { cn } from "@/lib/utils";
import { Eyebrow, MagneticLink, SectionHead, SlidingPills, StatusPill, Tag, Wave, usePointerGlow } from "./primitives";

export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const glowRef = usePointerGlow();
  return (
    <section ref={glowRef} id="top" className="hero-surface relative isolate pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div aria-hidden="true" data-testid="cursor-glow" className="cursor-glow" />
      <Wave className="-bottom-16" />
      <div className="glow-card bloom relative p-6 sm:p-10">
        <div className="flex flex-wrap gap-2">
          <StatusPill>{profile.status}</StatusPill>
          {profile.focus.map((f) => <Tag key={f}>{f}</Tag>)}
        </div>
        <p className="mt-8 font-mono text-sm text-subtle">{profile.name} · {profile.role}</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          Finding real vulnerabilities before attackers do.
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I'm <strong className="font-semibold text-foreground">{profile.name}</strong>, an undergraduate security researcher and penetration tester working on both sides, with a{" "}
          <strong className="font-semibold text-foreground">defensive focus</strong>. I build protection tooling and harden networks, and use{" "}
          <strong className="font-semibold text-foreground">offensive testing</strong> to find the gaps first, then hand back remediation your team can actually ship.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <MagneticLink href="#work">View Work <ArrowRight className="size-4" /></MagneticLink>
          <MagneticLink href="#contact" variant="ghost">Contact</MagneticLink>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
          <span className="mr-1 font-mono text-xs uppercase tracking-widest text-subtle">Core</span>
          {profile.tags.map((t) => (
            <span key={t} className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section aria-label="Key highlights" className="pb-14 sm:pb-20">
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-3">
        {highlights.map((h, i) => (
          <div key={h.label} data-reveal style={d(i * 80)} className={cn("p-5 sm:p-6", i > 0 && "border-t border-border sm:border-t-0 sm:border-l")}>
            <p className="font-mono text-xl font-semibold text-foreground sm:text-2xl">{h.value}</p>
            <p className="mt-1 text-sm text-subtle">{h.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="py-14 sm:py-20">
      <SectionHead eyebrow="// services & skills" title="Where I can help" body="Focused, hands-on security work — scoped clearly and reported plainly." />
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((s, i) => (
          <article key={s.title} data-reveal style={d(i * 90)} className="glow-card lift p-6">
            <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            <ul className="mt-4 space-y-2">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="py-14 sm:py-20">
      <SectionHead eyebrow="// methodology" title="A simple, repeatable approach" body="Written scope, runtime verification and clear remediation — every time." />
      <ol className="grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.n} data-reveal style={d(i * 100)} className="relative rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-status-border bg-status font-mono text-sm font-semibold text-status-foreground">{s.n}</span>
              <h3 className="font-bold text-foreground">{s.title}</h3>
              {i < steps.length - 1 && <ArrowRight aria-hidden className="ml-auto hidden size-4 text-subtle md:block" />}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const filters = [
  { id: "all", label: "All" },
  { id: "tools", label: "Tools" },
  { id: "research", label: "Research / Advisories" },
] as const;
type Filter = (typeof filters)[number]["id"];

const statusStyle: Record<Advisory["status"], string> = {
  Patched: "border-status-border bg-status text-status-foreground",
  Disclosed: "border-tag-border bg-tag text-tag-foreground",
  "In progress": "border-warn/40 bg-warn/10 text-warn",
};

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const showTools = filter !== "research";
  const showResearch = filter !== "tools";
  const count = useMemo(() => (showTools ? tools.length : 0) + (showResearch ? advisories.length : 0), [showTools, showResearch]);

  return (
    <section id="work" className="py-14 sm:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead eyebrow="// projects & research" title="Tools and disclosures" />
        <div data-reveal className="mb-10 flex flex-col items-start gap-2 md:items-end">
          <SlidingPills label="Filter work" items={filters} active={filter} onSelect={setFilter} />
          <p className="font-mono text-xs text-subtle" aria-live="polite">{count} items</p>
        </div>
      </div>

      {showTools && (
        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map((t) => (
            <article key={t.name} className="glow-card lift flex flex-col p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Tag>{t.version}</Tag>
                {t.stack.map((s) => <span key={s} className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">{s}</span>)}
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{t.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{t.body}</p>
              <a href={t.repo} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow hover:underline">
                <Github className="size-4" /> View repository
              </a>
            </article>
          ))}
        </div>
      )}

      {showResearch && (
        <div className={cn("overflow-hidden rounded-2xl border border-border bg-card", showTools && "mt-6")}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border font-mono text-xs uppercase tracking-wider text-subtle">
                <tr>
                  <th className="px-5 py-3 font-medium">Target</th>
                  <th className="px-5 py-3 font-medium">Summary</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Identifier</th>
                </tr>
              </thead>
              <tbody>
                {advisories.map((a) => (
                  <tr key={a.target} className="border-b border-border/60 last:border-0 transition-colors hover:bg-muted/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">{a.target}</p>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{a.summary}</td>
                    <td className="px-5 py-4">
                      <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium", statusStyle[a.status])}>{a.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-muted-foreground">{a.identifier}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <SectionHead eyebrow="// about & ethics" title={`About ${profile.name.split(" ")[0]}`} />
      <div data-reveal className="glow-card grid gap-10 p-6 sm:p-10 md:grid-cols-2">
        <div>
          <p className="leading-relaxed text-muted-foreground">
            {about}
          </p>
          <ol className="mt-8 space-y-6 border-l border-border pl-6">
            {timeline.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-primary bg-background" />
                <p className="font-mono text-xs text-subtle">{t.when}</p>
                <p className="mt-1 font-semibold text-foreground">{t.title}</p>
                <p className="text-sm text-muted-foreground">{t.where}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-status-border/60 bg-background/40 p-6">
          <div className="flex items-center gap-2">
            <Scale className="size-5 text-primary-glow" />
            <Eyebrow>responsible disclosure</Eyebrow>
          </div>
          <h3 className="mt-4 text-xl font-bold text-foreground">White-hat, always.</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {[
              "I only test systems I own or have written permission to test.",
              "Findings go privately to the vendor first, with time to fix before any publication.",
              "No data is kept, sold or shared beyond what's needed to prove impact.",
              "Clear reports and retests — the goal is fixed issues, not headlines.",
            ].map((r) => (
              <li key={r} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-border/70 pt-5">
            <span className="inline-flex rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-subtle">// how i work</span>
            <ul className="mt-4 space-y-4 text-sm">
              {workPrinciples.map((p) => (
                <li key={p.title} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full border border-primary/70" />
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{p.title}:</span> {p.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const socials = [
    { label: "GitHub", href: profile.links.github, Icon: Github },
    { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
  ];
  return (
    <section id="contact" className="relative overflow-hidden pt-14 pb-10 sm:pt-20">
      <div data-reveal className="glow-card relative z-10 p-6 text-center sm:p-12">
        <Eyebrow>// get in touch</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Let's make your systems harder to break.</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">Send a short description of your systems and goals, and I'll reply with how I can help.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <MagneticLink href={`mailto:${profile.email}`}><Mail className="size-4" /> Email me</MagneticLink>
          <button onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 font-mono text-sm text-foreground transition-colors hover:border-border-strong">
            {copied ? <Check className="size-4 text-primary-glow" /> : <Copy className="size-4" />}
            <span aria-live="polite">{copied ? "Copied!" : profile.email}</span>
          </button>
        </div>
        <div className="mt-8 flex justify-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-tag-foreground">
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>
      <Wave className="bottom-0" />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-card/40">
      <div className="portfolio-shell py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div className="min-w-0">
            <a href="#top" className="font-mono text-base font-semibold text-foreground">{profile.name}</a>
            <p className="mt-2 text-sm text-muted-foreground">{profile.role}</p>
            <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-status-foreground">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-status-foreground" />{profile.status}
            </p>
          </div>
          <div className="flex flex-col gap-5 lg:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="transition-colors hover:text-primary-glow">{s.label}</a>)}
              <a href="#contact" className="transition-colors hover:text-primary-glow">Contact</a>
            </nav>
            <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary-glow"><Github className="size-4" />GitHub</a>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-primary-glow"><Mail className="size-4" />Email me</a>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5 font-mono text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#top" className="inline-flex min-h-9 items-center gap-2 hover:text-primary-glow">Back to top <ArrowUp className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
