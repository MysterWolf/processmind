import { useState, useEffect, useRef } from "react";

// ══════════════════════════════════════════════════════════
//  PROCESSMIND LLC — BRAND PALETTE
//  Update CSS variables below to retheme the entire site.
// ══════════════════════════════════════════════════════════

const SERVICES = [
  {
    id: "it",
    label: "IT Consulting",
    icon: "⬡",
    desc: "Infrastructure assessment, vendor evaluation, and technology roadmaps sized for your organization — not a Fortune 500.",
    items: ["System audits & gap analysis", "Vendor selection & negotiation", "Technology roadmaps", "IT governance frameworks"],
  },
  {
    id: "bpa",
    label: "Business Process Analysis",
    icon: "⬡",
    desc: "We map how work actually moves through your organization, find where it stalls, and document what lives in people's heads.",
    items: ["Seven-step discovery framework", "Process documentation", "Failure mode analysis", "Knowledge extraction"],
  },
  {
    id: "wa",
    label: "Workflow Automation",
    icon: "⬡",
    desc: "AI-enabled solutions and automation built for the tools your team already uses — no rip-and-replace, no enterprise contracts.",
    items: ["AI integration & automation", "Custom workflow tools", "FBDI & data pipeline work", "Maintenance-ready builds"],
  },
];

const steps = [
  { n: "01", name: "Map",      desc: "Define the actual rules — not what people think they are. What they are." },
  { n: "02", name: "Fail",     desc: "Find where and why the process breaks. The failure mode is always the real problem." },
  { n: "03", name: "Fit",      desc: "Match the solution to the tools and people already in place." },
  { n: "04", name: "Separate", desc: "Distinguish intake from output. Most process debt lives in this confusion." },
  { n: "05", name: "Backend",  desc: "Surface where the knowledge actually lives — usually in someone's head." },
  { n: "06", name: "Own",      desc: "Build buy-in. A solution nobody owns is a solution that won't last." },
  { n: "07", name: "Extend",   desc: "Define what becomes possible once the immediate problem is solved." },
];

const useCases = [
  {
    sector: "Operations",
    title: "When the process lives in one person's head",
    desc: "An FBDI template built in one week eliminated $200K+ in manual processing costs. The process existed — it just wasn't documented, automated, or transferable.",
    tag: "Process Automation",
  },
  {
    sector: "Creative Business",
    title: "When growth is blocked by invisible friction",
    desc: "An art business limited to one auction cycle per period because the workflow was too labor-intensive. Systematized submission, direct collector channel, and service booking — unlocking scale.",
    tag: "Business Modernization",
  },
  {
    sector: "Team Development",
    title: "When knowledge walks out the door",
    desc: "A technical team with no succession plan. Structured knowledge transfer, governance framework, and 90-day development plans for each team member.",
    tag: "Knowledge Transfer",
  },
  {
    sector: "Municipal & Healthcare",
    title: "When manual processes meet compliance",
    desc: "Government and healthcare workflows are notoriously manual. We map the rules, find the gaps, and build solutions that meet compliance without enterprise vendor contracts.",
    tag: "Government & Healthcare",
  },
];

const stats = [
  { value: 200, suffix: "K+", label: "Documented cost savings from a single engagement" },
  { value: 7,   suffix: "",   label: "Step framework applied to every engagement" },
  { value: 90,  suffix: "%",  label: "Of process problems trace back to undocumented knowledge" },
  { value: 3,   suffix: "x",  label: "Average ROI on first-year engagements" },
];

// ── Hooks ──────────────────────────────────────────────────
function useReveal(threshold = 0.08) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, v];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, v] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0,
      transform: v ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

function AnimatedStat({ value, suffix, label, delay = 0 }) {
  const [ref, v] = useReveal();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!v) return;
    const duration = 1800, steps = 60, increment = value / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += increment;
      if (cur >= value) { setCount(value); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, duration / steps);
    return () => clearInterval(t);
  }, [v, value]);
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0, transform: v ? "none" : "translateY(16px)",
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      padding: "28px 24px", borderLeft: "1px solid var(--pm-border)",
    }}>
      <div style={{ fontSize: 48, fontWeight: 700, color: "var(--pm-gold)", lineHeight: 1, marginBottom: 10, fontFamily: "var(--pm-body)", letterSpacing: "-0.02em" }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: 12, color: "var(--pm-muted)", lineHeight: 1.6 }}>{label}</div>
    </div>
  );
}

function ServiceCard({ svc, index }) {
  const [hov, setHov] = useState(false);
  const [ref, v] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0, transform: v ? "none" : "translateY(20px)",
      transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
    }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          padding: "36px 32px",
          background: hov ? "var(--pm-surface-hover)" : "var(--pm-surface)",
          borderTop: `2px solid ${hov ? "var(--pm-gold)" : "var(--pm-border)"}`,
          transition: "all 0.2s ease",
          height: "100%",
          display: "flex", flexDirection: "column",
        }}
      >
        <div style={{ fontSize: 10, color: "var(--pm-gold)", fontFamily: "var(--pm-mono)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>
          0{index + 1}
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, color: "var(--pm-text)", marginBottom: 16, letterSpacing: "-0.01em", lineHeight: 1.3 }}>
          {svc.label}
        </div>
        <div style={{ fontSize: 14, color: "var(--pm-muted)", lineHeight: 1.75, marginBottom: 24, flex: 1 }}>
          {svc.desc}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {svc.items.map(item => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: hov ? "var(--pm-text-mid)" : "var(--pm-muted)" }}>
              <span style={{ width: 16, height: 1, background: "var(--pm-gold)", flexShrink: 0 }} />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepRow({ s, index }) {
  const [hov, setHov] = useState(false);
  const [ref, v] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0, transform: v ? "none" : "translateY(12px)",
      transition: `opacity 0.5s ease ${index * 0.06}s, transform 0.5s ease ${index * 0.06}s`,
    }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "grid", gridTemplateColumns: "56px 140px 1fr",
          gap: 28, padding: "22px 0", cursor: "default",
          borderBottom: "1px solid var(--pm-border)",
        }}
      >
        <div style={{ fontFamily: "var(--pm-mono)", fontSize: 10, color: hov ? "var(--pm-gold)" : "var(--pm-muted)", letterSpacing: "0.1em", paddingTop: 2, transition: "color 0.2s" }}>
          {s.n}
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: hov ? "var(--pm-gold)" : "var(--pm-text)", transition: "color 0.2s", letterSpacing: "-0.01em" }}>
          {s.name}
        </div>
        <div style={{ fontSize: 13, color: "var(--pm-muted)", lineHeight: 1.7 }}>{s.desc}</div>
      </div>
    </div>
  );
}

function UseCaseCard({ c, index }) {
  const [hov, setHov] = useState(false);
  const [ref, v] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0, transform: v ? "none" : "translateY(16px)",
      transition: `opacity 0.6s ease ${(index % 2) * 0.1}s, transform 0.6s ease ${(index % 2) * 0.1}s`,
    }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          padding: "32px 28px",
          background: hov ? "var(--pm-surface-hover)" : "var(--pm-surface)",
          borderLeft: `2px solid ${hov ? "var(--pm-gold)" : "transparent"}`,
          transition: "all 0.2s ease", height: "100%",
        }}
      >
        <div style={{ fontSize: 10, color: "var(--pm-gold)", fontFamily: "var(--pm-mono)", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 16, height: 1, background: "var(--pm-gold)" }} />
          {c.sector}
        </div>
        <div style={{ fontSize: 17, fontWeight: 600, color: "var(--pm-text)", lineHeight: 1.3, marginBottom: 14, letterSpacing: "-0.01em" }}>
          {c.title}
        </div>
        <div style={{ fontSize: 13, color: "var(--pm-muted)", lineHeight: 1.75, marginBottom: 18 }}>{c.desc}</div>
        <div style={{ display: "inline-block", fontSize: 10, color: "var(--pm-gold)", border: "1px solid var(--pm-gold-dim)", padding: "3px 10px", fontFamily: "var(--pm-mono)", letterSpacing: "0.08em" }}>
          {c.tag}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────
export default function ProcessMind() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const [form, setForm] = useState({ name: "", email: "", org: "", problem: "" });
  const setField = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const sendRequest = () => {
    const subject = form.org.trim()
      ? `Discovery Call Request — ${form.org.trim()}`
      : "Discovery Call Request";
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Organization: ${form.org.trim()}`,
      "",
      "Problem:",
      form.problem.trim(),
    ].join("\r\n");
    window.location.href =
      `mailto:info@theprocessmind.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div style={{ background: "var(--pm-bg)", minHeight: "100vh", color: "var(--pm-text)", fontFamily: "var(--pm-body)" }}>
      <style>{`
        /* ══════════════════════════════════════════════════════
           PROCESSMIND LLC — BRAND PALETTE v2
           Update CSS variables to retheme the entire site.
           ══════════════════════════════════════════════════════ */
        :root {
          --pm-bg:           #F7F6F3;   /* MWS off-white — card back bg */
          --pm-surface:      #EFEEE9;   /* elevated surfaces */
          --pm-surface-hover:#E5E3DC;   /* card hover */
          --pm-dark:         #E8E6DF;   /* alternate sections / footer */
          --pm-text:         #111009;   /* MWS ink — primary text */
          --pm-text-mid:     #3A3830;   /* secondary text */
          --pm-muted:        #6B6760;   /* hints, labels, metadata */
          --pm-gold:         #C4A962;   /* MWS brand gold */
          --pm-gold-dim:     #C4A96240; /* gold at low opacity */
          --pm-border:       #DDDAD2;   /* borders */
          --pm-body:         'Inter', system-ui, sans-serif;
          --pm-mono:         'DM Mono', monospace;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: var(--pm-bg); }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--pm-bg); }
        ::-webkit-scrollbar-thumb { background: var(--pm-border); }

        .sec { max-width: 1080px; margin: 0 auto; padding: 0 48px; }

        /* Nav links */
        .nb { font-size: 11px; color: var(--pm-muted); cursor: pointer; background: none; border: none;
              font-family: var(--pm-mono); letter-spacing: 0.08em; text-transform: uppercase;
              transition: color 0.15s; padding: 0; }
        .nb:hover { color: var(--pm-text); }

        /* Buttons */
        .btn-primary { background: var(--pm-gold); color: #111009; border: none;
                       padding: 13px 28px; font-size: 11px; letter-spacing: 0.12em;
                       text-transform: uppercase; cursor: pointer; font-family: var(--pm-mono);
                       font-weight: 500; transition: opacity 0.2s, transform 0.15s; }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-ghost { background: transparent; color: var(--pm-text);
                     border: 1px solid var(--pm-border); padding: 13px 28px;
                     font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
                     cursor: pointer; font-family: var(--pm-mono);
                     transition: border-color 0.2s, transform 0.15s; }
        .btn-ghost:hover { border-color: var(--pm-gold-dim); transform: translateY(-1px); }

        /* Section label */
        .sec-label { font-size: 10px; color: var(--pm-gold); font-family: var(--pm-mono);
                     letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 14px;
                     display: flex; align-items: center; gap: 10px; }
        .sec-label::before { content: ''; display: block; width: 24px; height: 1px; background: var(--pm-gold); }

        /* Marquee */
        .marquee-wrap { overflow: hidden; border-top: 1px solid var(--pm-border); border-bottom: 1px solid var(--pm-border); padding: 13px 0; }
        .marquee-track { display: flex; animation: marquee 32s linear infinite; width: max-content; }
        .marquee-item { font-family: var(--pm-mono); font-size: 11px; color: var(--pm-muted); letter-spacing: 0.12em; text-transform: uppercase; padding: 0 36px; white-space: nowrap; }
        .marquee-dot { color: var(--pm-gold); margin: 0 4px; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

        /* Input styles */
        .pm-input {
          width: 100%; padding: 11px 14px;
          background: var(--pm-surface); border: 1px solid var(--pm-border);
          font-size: 13px; font-family: var(--pm-body); color: var(--pm-text);
          outline: none; transition: border-color 0.2s;
        }
        .pm-input:focus { border-color: var(--pm-gold); }
        .pm-input::placeholder { color: var(--pm-muted); }

        @media (max-width: 720px) {
          .sec { padding: 0 20px; }
          .hero-h1 { font-size: clamp(36px, 10vw, 56px) !important; }
          .two-col { grid-template-columns: 1fr !important; gap: 48px !important; }
          .three-col { grid-template-columns: 1fr !important; }
          .four-col { grid-template-columns: repeat(2,1fr) !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(247,246,243,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid var(--pm-border)" : "1px solid transparent",
        transition: "all 0.3s ease",
        padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        {/* Logo */}
        <div onClick={() => go("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "var(--pm-dark)", border: "1.5px solid var(--pm-gold)",
            boxShadow: "0 0 0 1px var(--pm-bg), 0 0 0 2.5px rgba(196,169,98,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <span style={{ fontFamily: "Georgia, serif", fontSize: 10, fontWeight: 700, color: "var(--pm-text)", letterSpacing: "-0.5px" }}>PM</span>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--pm-text)", letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.1 }}>
              ProcessMind
            </div>
            <div style={{ fontSize: 9, letterSpacing: "0.22em", color: "var(--pm-gold)", textTransform: "uppercase", fontFamily: "var(--pm-mono)" }}>
              LLC
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hide-mobile" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {["services", "framework", "work", "about", "contact"].map(id => (
            <button key={id} className="nb" onClick={() => go(id)}>{id}</button>
          ))}
          <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 10 }} onClick={() => go("contact")}>
            Book a call
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="nb" style={{ display: "none" }} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
          background: "rgba(247,246,243,0.98)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--pm-border)",
          padding: "24px 20px", display: "flex", flexDirection: "column", gap: 20,
        }}>
          {["services", "framework", "work", "about", "contact"].map(id => (
            <button key={id} className="nb" style={{ textAlign: "left", fontSize: 13 }} onClick={() => go(id)}>{id}</button>
          ))}
          <button className="btn-primary" onClick={() => go("contact")}>Book a call</button>
        </div>
      )}

      {/* ── HERO ────────────────────────────────────────── */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "120px 48px 80px", position: "relative", overflow: "hidden", zIndex: 1,
      }}>
        {/* Background geometric accents */}
        <div style={{
          position: "absolute", right: 80, top: "50%", transform: "translateY(-50%)",
          width: 320, height: 320, border: "1px solid var(--pm-border)", borderRadius: "50%",
          opacity: 0, animation: "fadeIn 2s ease 0.5s forwards",
        }} />
        <div style={{
          position: "absolute", right: 120, top: "50%", transform: "translateY(-50%)",
          width: 220, height: 220, border: "1px solid var(--pm-gold-dim)", borderRadius: "50%",
          opacity: 0, animation: "fadeIn 2s ease 0.8s forwards",
        }} />

        <div className="sec" style={{ padding: 0, position: "relative", zIndex: 1 }}>

          {/* Eyebrow */}
          <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.1s forwards", marginBottom: 20 }}>
            <div className="sec-label" style={{ marginBottom: 0 }}>
              IT Consulting · Business Process Analysis · Workflow Automation
            </div>
          </div>

          {/* Headline — services-first, no tagline */}
          <div style={{ opacity: 0, animation: "fadeUp 0.9s ease 0.2s forwards", marginBottom: 32 }}>
            <h1 className="hero-h1" style={{
              fontSize: "clamp(44px, 5.5vw, 72px)",
              fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em",
              color: "var(--pm-text)", maxWidth: 760,
            }}>
              Process consulting<br />
              and IT solutions<br />
              <span style={{ color: "var(--pm-gold)", fontWeight: 400 }}>for organizations that move.</span>
            </h1>
          </div>

          {/* Sub */}
          <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.34s forwards", marginBottom: 44 }}>
            <p style={{ fontSize: 16, color: "var(--pm-muted)", maxWidth: 500, lineHeight: 1.8, fontWeight: 400 }}>
              We map what's broken, extract what's undocumented, and build the fix.
              Enterprise-grade consulting — without the enterprise overhead.
            </p>
          </div>

          {/* CTAs */}
          <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.44s forwards", display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 60 }}>
            <button className="btn-primary" onClick={() => go("contact")}>Book a discovery call</button>
            <button className="btn-ghost" onClick={() => go("services")}>View services</button>
          </div>

          {/* Bottom strip */}
          <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.56s forwards" }}>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap", paddingTop: 32, borderTop: "1px solid var(--pm-border)" }}>
              {[
                ["Email", "info@theprocessmind.com"],
                ["Web", "theprocessmind.com"],
                ["Discovery", "30 min · no obligation"],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: 9, color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 12, color: "var(--pm-text-mid)" }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────── */}
      <div className="marquee-wrap" style={{ position: "relative", zIndex: 1 }}>
        <div className="marquee-track">
          {[...Array(2)].map((_, ri) =>
            ["IT Consulting", "Business Process Analysis", "Workflow Automation", "Knowledge Transfer", "Process Automation", "AI-Enabled Solutions", "Municipal & Healthcare"].map((s, i) => (
              <span key={`${ri}-${i}`} className="marquee-item">
                {s}<span className="marquee-dot">·</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="services" style={{ padding: "96px 0", background: "var(--pm-dark)", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <Reveal>
            <div style={{ marginBottom: 56 }}>
              <div className="sec-label">What we do</div>
              <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", color: "var(--pm-text)", lineHeight: 1.1, maxWidth: 560, marginBottom: 16 }}>
                Three services.<br />One framework.
              </h2>
              <p style={{ fontSize: 14, color: "var(--pm-muted)", maxWidth: 480, lineHeight: 1.75 }}>
                Every engagement applies the same proven seven-step methodology, regardless of which service brought you in.
              </p>
            </div>
          </Reveal>

          <div className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "var(--pm-border)" }}>
            {SERVICES.map((svc, i) => (
              <ServiceCard key={svc.id} svc={svc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────── */}
      <section style={{ padding: "80px 0", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
            {stats.map((s, i) => (
              <AnimatedStat key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FRAMEWORK ───────────────────────────────────── */}
      <section id="framework" style={{ padding: "96px 0", background: "var(--pm-dark)", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <Reveal>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 48, flexWrap: "wrap", gap: 24 }}>
              <div>
                <div className="sec-label">The methodology</div>
                <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", color: "var(--pm-text)", lineHeight: 1 }}>
                  Seven Steps
                </h2>
              </div>
              <p style={{ fontSize: 13, color: "var(--pm-muted)", maxWidth: 360, lineHeight: 1.75, alignSelf: "flex-end" }}>
                Every engagement runs this framework in order. Skipping steps is how process consultants create new problems instead of solving old ones.
              </p>
            </div>
          </Reveal>

          <div style={{ borderTop: "1px solid var(--pm-border)" }}>
            {steps.map((s, i) => <StepRow key={s.n} s={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── USE CASES ───────────────────────────────────── */}
      <section id="work" style={{ padding: "96px 0", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <Reveal>
            <div style={{ marginBottom: 56 }}>
              <div className="sec-label">Where we work</div>
              <h2 style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", color: "var(--pm-text)", lineHeight: 1, marginBottom: 14 }}>
                Engagements
              </h2>
              <p style={{ fontSize: 14, color: "var(--pm-muted)", maxWidth: 500, lineHeight: 1.75 }}>
                The framework applies to any organization where a process exists, knowledge lives in someone's head, and the cost of doing nothing is real.
              </p>
            </div>
          </Reveal>

          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "var(--pm-border)" }}>
            {useCases.map((c, i) => <UseCaseCard key={c.title} c={c} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────── */}
      <section id="about" style={{ padding: "96px 0", background: "var(--pm-dark)", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <Reveal>
              <div className="sec-label">About</div>
              <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 24, color: "var(--pm-text)" }}>
                Small firm.<br />
                <span style={{ color: "var(--pm-gold)" }}>Real results.</span>
              </h2>
              <p style={{ color: "var(--pm-muted)", lineHeight: 1.85, fontSize: 14, marginBottom: 18 }}>
                ProcessMind LLC is a process consulting and AI-enabled solutions firm. We apply a proven seven-step framework to organizations where broken processes are costing time, money, or institutional knowledge. Finance, healthcare, legal, creative, municipal — the framework works across all of them.
              </p>
              <p style={{ color: "var(--pm-muted)", lineHeight: 1.85, fontSize: 14, marginBottom: 36 }}>
                We are not a large consulting firm. We do not send a team of analysts to bill you for weeks of discovery. We come in, extract what we need, and deliver a solution. The engagement is focused, the output is real, and the price reflects the value — not the headcount.
              </p>
              <button className="btn-primary" onClick={() => go("contact")}>Book a discovery call</button>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--pm-border)" }}>
                {[
                  ["Approach",          "Seven-step framework applied to every engagement"],
                  ["Deliverable",       "Audit report + actionable roadmap"],
                  ["Industries",        "Finance · Healthcare · Legal · Operations · Municipal"],
                ].map(([l, v]) => (
                  <div key={l} style={{ background: "var(--pm-surface)", padding: "16px 20px", display: "flex", gap: 20, alignItems: "baseline" }}>
                    <div style={{ fontSize: 10, color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", letterSpacing: "0.1em", textTransform: "uppercase", minWidth: 100, flexShrink: 0 }}>{l}</div>
                    <div style={{ fontSize: 13, color: "var(--pm-text-mid)", lineHeight: 1.5 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ────────────────────────────────────── */}
      <section style={{ padding: "72px 0", borderTop: "1px solid var(--pm-border)", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 36 }}>
              <div>
                <div className="sec-label" style={{ marginBottom: 12 }}>Ready to start</div>
                <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", color: "var(--pm-text)", lineHeight: 1.15, maxWidth: 500 }}>
                  Tell us what's broken.<br />
                  <span style={{ color: "var(--pm-gold)", fontWeight: 400 }}>We'll handle the rest.</span>
                </h2>
              </div>
              <button className="btn-primary" onClick={() => go("contact")}>Book a discovery call</button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────── */}
      <section id="contact" style={{ padding: "96px 0", background: "var(--pm-dark)", position: "relative", zIndex: 1 }}>
        <div className="sec">
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <Reveal>
              <div className="sec-label">Get in touch</div>
              <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 24, color: "var(--pm-text)" }}>
                Book a<br />
                <span style={{ color: "var(--pm-gold)", fontWeight: 400 }}>discovery call.</span>
              </h2>
              <p style={{ color: "var(--pm-muted)", fontSize: 14, lineHeight: 1.85, marginBottom: 36 }}>
                30 minutes. We listen to what's broken, ask the questions you haven't thought to ask, and tell you plainly whether we can help. No pitch. No proposal deck.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  ["Email", "info@theprocessmind.com"],
                  ["Response time", "Within one business day"],
                  ["Discovery call", "30 minutes — no obligation"],
                ].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 9, color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>{l}</div>
                    <div style={{ fontSize: 13, color: "var(--pm-text-mid)" }}>{v}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { key: "name",  label: "Your name",     type: "text",  placeholder: "Name" },
                  { key: "email", label: "Email address", type: "email", placeholder: "you@organization.com" },
                  { key: "org",   label: "Organization",  type: "text",  placeholder: "Company or department" },
                ].map(f => (
                  <div key={f.key}>
                    <label htmlFor={`pm-${f.key}`} style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", marginBottom: 6, display: "block" }}>{f.label}</label>
                    <input id={`pm-${f.key}`} type={f.type} placeholder={f.placeholder} className="pm-input" value={form[f.key]} onChange={setField(f.key)} />
                  </div>
                ))}
                <div>
                  <label htmlFor="pm-problem" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", marginBottom: 6, display: "block" }}>
                    Describe the problem
                  </label>
                  <textarea id="pm-problem" rows={5} placeholder="What's broken? What's it costing you? How long has it been this way?" className="pm-input" style={{ resize: "vertical" }} value={form.problem} onChange={setField("problem")} />
                </div>
                <button
                  className="btn-primary"
                  onClick={sendRequest}
                >
                  Request a discovery call
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <footer style={{ borderTop: "1px solid var(--pm-border)", background: "var(--pm-dark)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--pm-bg)", border: "1px solid var(--pm-gold)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "Georgia, serif", fontSize: 7, fontWeight: 700, color: "var(--pm-text)" }}>PM</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--pm-text)", letterSpacing: "0.04em", textTransform: "uppercase" }}>ProcessMind LLC</span>
            <span style={{ fontSize: 11, color: "var(--pm-muted)", marginLeft: 6 }}>· theprocessmind.com</span>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["services", "framework", "work", "about", "contact"].map(id => (
              <button key={id} className="nb" onClick={() => go(id)}>{id}</button>
            ))}
          </div>
          <div style={{ fontSize: 10, color: "var(--pm-muted)", fontFamily: "var(--pm-mono)", letterSpacing: "0.08em" }}>
            © 2026 ProcessMind LLC
          </div>
        </div>
      </footer>
    </div>
  );
}
