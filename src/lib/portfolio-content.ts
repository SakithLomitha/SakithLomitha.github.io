export const profile = {
  name: "Sakith Lomitha",
  handle: "Sakith Lomitha",
  role: "Security Researcher & Penetration Tester",
  email: "sakithlomitha@gmail.com",
  status: "Undergraduate · Open to opportunities",
  focus: ["Defensive Security", "Offensive Security"],
  tags: ["Endpoint Protection", "Network Defense", "Vulnerability Research", "Pentesting"],
  links: {
    github: "https://github.com/SakithLomitha",
    linkedin: "#",
  },
};

export const sections = [
  { id: "services", label: "Services" },
  { id: "approach", label: "Approach" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
] as const;

export const highlights = [
  { value: "2", label: "Tools & projects shipped" },
  { value: "3", label: "Advisories / labs" },
  { value: "4", label: "Core focus areas" },
];

export const services = [
  {
    title: "Network Security",
    body: "Hardening reviews of perimeter, internal segments and cloud edges.",
    points: ["Segmentation & exposure review", "Firewall / ACL analysis", "Service hardening guidance"],
    tags: ["Nmap", "Wireshark", "pfSense"],
  },
  {
    title: "Vulnerability Research",
    body: "Finding real, reproducible flaws and documenting them clearly.",
    points: ["Source & binary review", "Proof-of-concept development", "Coordinated disclosure"],
    tags: ["Ghidra", "Semgrep", "GDB"],
  },
  {
    title: "Offensive Testing",
    body: "Scoped web, API and infrastructure testing with written rules of engagement.",
    points: ["OWASP Top 10 & API Top 10", "Auth & session logic", "Privilege escalation paths"],
    tags: ["Burp Suite", "ffuf", "Metasploit"],
  },
  {
    title: "Security Tooling",
    body: "Small, focused tools that automate the boring parts of security work.",
    points: ["Recon & triage automation", "Detection helpers", "CI security checks"],
    tags: ["Python", "Rust", "Go"],
  },
];

export const steps = [
  { n: "01", title: "Scope", body: "Written scope, rules of engagement and success criteria agreed before any testing." },
  { n: "02", title: "Test", body: "Manual testing backed by tooling, every finding verified at runtime — no scanner noise." },
  { n: "03", title: "Report", body: "Clear severity, reproduction steps and practical remediation your team can act on." },
  { n: "04", title: "Retest", body: "Fixes verified against the original issue so you know the risk is actually closed." },
];

export type Tool = { name: string; body: string; version: string; stack: string[]; repo: string };
export const tools: Tool[] = [
  { name: "Xyrix Sentinel", body: "Windows session vault & infostealer shield in Rust — decoy canary traps, real-time ETW file/process monitoring and freeze-first response protect browser cookies, saved passwords, tokens and wallets with zero kernel drivers.", version: "v1.8.2", stack: ["Rust", "Windows", "Linux"], repo: "https://github.com/SakithLomitha/Xyrix-Sentinel-Releases" },
  { name: "Zyphrax", body: "Local-first consumer endpoint protection in Rust (active development). Combines YARA-X scanning, Ed25519-signed hash indexes, PE/ELF static analysis, and reversible quarantine with an explainable detection engine.", version: "In Dev", stack: ["Rust", "Cross-platform"], repo: "https://github.com/SakithLomitha" },
];

export type Advisory = { target: string; summary: string; status: "Disclosed" | "Patched" | "In progress"; identifier: string };
export const advisories: Advisory[] = [
  { target: "libical", summary: "Stack exhaustion via icalvcal_traverse_objects (libical through 4.0.9)", status: "Patched", identifier: "CVE-2026-161560" },
  { target: "libical", summary: "NULL pointer dereference via get_alarm_properties (libical through 4.0.9)", status: "Patched", identifier: "CVE-2026-157265" },
  { target: "FreeRDP", summary: "Drive redirection path filter accepts Windows-normalizable parent reference", status: "Patched", identifier: "Pending" },
];

export const about =
  "I got into security by digging into how networks and low-level software behave under the hood—and where their assumptions break. Today I hunt memory-safety and logic flaws in open-source C/C++ codebases, build lightweight defensive tooling in Rust, and run multi-subnet network security labs. I'm focused on growing in ethical hacking, penetration testing, and network security, and I enjoy working with engineering teams that care about fixing root causes cleanly.";

export const timeline = [
  { when: "Present", title: "Open-source and client-side vulnerability research", where: "Responsible disclosure of vulnerabilities across open-source projects, with CVEs assigned and advisories published." },
  { when: "Present", title: "Security Tool Developer", where: "Xyrix-Sentinel & Zyphrax (Rust)" },
  { when: "Present", title: "BSc (Hons) in Ethical Hacking and Network Security (Undergraduate)", where: "Coventry University (Delivered via NIBM)" },
];

export const workPrinciples = [
  { title: "Reproducible PoCs", body: "Every report includes minimal, runtime-verified steps—no guesswork for maintainers." },
  { title: "Craftsmanship under the hood", body: "I care as much about clean root-cause fixes and hidden edge cases as the surface result." },
  { title: "Local-first by default", body: "Security tools I build run lean, respect user privacy, and avoid unnecessary telemetry." },
];
