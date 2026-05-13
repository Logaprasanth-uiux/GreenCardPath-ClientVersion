import { useState, useEffect, useRef, useCallback } from "react";

/* ─── DESIGN TOKENS ─── */
const T = {
  bg: "#0B0F14",
  bgSoft: "#101820",
  bgCard: "rgba(255,255,255,0.025)",
  bgCardHover: "rgba(255,255,255,0.045)",
  text: "#E8E2D6",
  textMuted: "rgba(232,226,214,0.5)",
  textFaint: "rgba(232,226,214,0.3)",
  gold: "#D4A853",
  goldSoft: "rgba(212,168,83,0.12)",
  goldBorder: "rgba(212,168,83,0.25)",
  green: "#3DAA7D",
  greenSoft: "rgba(61,170,125,0.1)",
  greenBorder: "rgba(61,170,125,0.25)",
  teal: "#5AB4C5",
  coral: "#E07A5F",
  serif: "'Cormorant Garamond', Georgia, serif",
  sans: "'Outfit', Helvetica, sans-serif",
  radius: 14,
  border: "1px solid rgba(255,255,255,0.06)",
};

/* ─── SCROLL HOOK ─── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    o.observe(el);
    return () => o.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.75s ${delay}s cubic-bezier(.22,1,.36,1), transform 0.75s ${delay}s cubic-bezier(.22,1,.36,1)`,
      ...style,
    }}>{children}</div>
  );
}

/* ─── SECTION LABEL ─── */
function SectionLabel({ text, color = T.gold }) {
  return (
    <div style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color, textTransform: "uppercase", marginBottom: 12 }}>{text}</div>
  );
}

/* ─── NAV ─── */
function Nav({ onCTA }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { label: "EB-1A & NIW", href: "#what" },
    { label: "Eligibility", href: "#qualify" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      height: 68, display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 clamp(16px, 5vw, 64px)",
      background: scrolled ? "rgba(11,15,20,0.94)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 8, background: `linear-gradient(135deg, ${T.gold}, ${T.green})`,
          display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: T.bg,
          fontFamily: T.serif,
        }}>1A</div>
        <span style={{ fontFamily: T.serif, fontSize: 19, fontWeight: 700, color: T.text, letterSpacing: "-0.01em" }}>GreenCard Path</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {links.map(l => (
          <a key={l.label} href={l.href} style={{
            color: T.textMuted, textDecoration: "none", fontSize: 13, fontFamily: T.sans, fontWeight: 500,
            transition: "color 0.2s",
          }} onMouseEnter={e => e.target.style.color = T.text} onMouseLeave={e => e.target.style.color = T.textMuted}
            className="nav-link">{l.label}</a>
        ))}
        <button onClick={onCTA} style={{
          background: T.gold, color: T.bg, border: "none", padding: "9px 20px", borderRadius: 8,
          fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: T.sans,
          transition: "transform 0.2s, box-shadow 0.2s",
        }} onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = `0 6px 24px rgba(212,168,83,0.25)`; }}
          onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}>
          Free Consultation →
        </button>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero({ onCTA }) {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      alignItems: "center", textAlign: "center", padding: "120px clamp(16px, 6vw, 80px) 80px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Ambient glows */}
      <div style={{ position: "absolute", top: "-25%", left: "-15%", width: "55%", height: "55%", background: `radial-gradient(ellipse, rgba(212,168,83,0.06) 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-15%", right: "-15%", width: "50%", height: "50%", background: `radial-gradient(ellipse, rgba(61,170,125,0.04) 0%, transparent 70%)`, pointerEvents: "none" }} />
      {/* Grain overlay */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none" }} />

      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: T.greenSoft, border: `1px solid ${T.greenBorder}`, borderRadius: 100,
        padding: "6px 16px", marginBottom: 28,
        animation: "fadeDown 0.7s cubic-bezier(.22,1,.36,1) both",
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.green, animation: "pulse 2.5s infinite" }} />
        <span style={{ fontSize: 12, color: T.green, fontFamily: T.sans, fontWeight: 600 }}>No employer sponsorship required</span>
      </div>

      <h1 style={{
        fontFamily: T.serif, fontSize: "clamp(38px, 6.5vw, 76px)", lineHeight: 1.06, fontWeight: 600,
        color: T.text, maxWidth: 850, margin: "0 auto 24px", letterSpacing: "-0.03em",
        animation: "fadeUp 0.8s 0.1s cubic-bezier(.22,1,.36,1) both",
      }}>
        Your Path to a{" "}
        <span style={{ background: `linear-gradient(135deg, ${T.gold}, ${T.coral})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          US Green Card
        </span>
        {" "}Starts Here
      </h1>

      <p style={{
        fontFamily: T.sans, fontSize: "clamp(15px, 1.8vw, 19px)", color: T.textMuted,
        maxWidth: 560, lineHeight: 1.65, margin: "0 auto 44px",
        animation: "fadeUp 0.8s 0.25s cubic-bezier(.22,1,.36,1) both",
      }}>
        We help extraordinary professionals file EB-1A and NIW
        self-petitions — without an employer, without a lottery, and
        with a track record of approvals.
      </p>

      <div style={{
        display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center",
        animation: "fadeUp 0.8s 0.4s cubic-bezier(.22,1,.36,1) both",
      }}>
        <button onClick={onCTA} style={{
          background: T.gold, color: T.bg, border: "none", padding: "15px 34px", borderRadius: 10,
          fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: T.sans,
          transition: "transform 0.2s, box-shadow 0.2s",
        }} onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 8px 30px rgba(212,168,83,0.25)`; }}
          onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}>
          Check My Eligibility →
        </button>
        <button onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })} style={{
          background: "rgba(255,255,255,0.05)", color: T.text, border: T.border,
          padding: "15px 34px", borderRadius: 10, fontSize: 15, fontWeight: 600,
          cursor: "pointer", fontFamily: T.sans, transition: "background 0.2s",
        }} onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.08)"}
          onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.05)"}>
          See How It Works
        </button>
      </div>

      <div style={{
        display: "flex", gap: 48, marginTop: 64, flexWrap: "wrap", justifyContent: "center",
        animation: "fadeUp 0.8s 0.55s cubic-bezier(.22,1,.36,1) both",
      }}>
        {[["50+", "Petitions Filed"], ["96%", "Approval Rate"], ["0", "Employer Needed"]].map(([n, l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: T.serif, fontSize: 30, fontWeight: 700, color: T.gold }}>{n}</div>
            <div style={{ fontSize: 12, color: T.textFaint, fontFamily: T.sans, marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── WHAT IS EB-1A / NIW ─── */
function WhatSection() {
  const cards = [
    {
      tag: "EB-1A", title: "Extraordinary Ability",
      color: T.gold, soft: T.goldSoft, borderC: T.goldBorder,
      desc: "For individuals who have risen to the top of their field through sustained national or international acclaim.",
      bestFor: "Researchers, engineers, founders, and artists with major achievements.",
      signals: [
        "Published research or original contributions",
        "Awards or prizes for excellence",
        "High salary or remuneration",
        "Patents, citations, or media coverage",
      ],
      timeline: "4–8 months (15 days with Premium Processing)",
    },
    {
      tag: "NIW", title: "National Interest Waiver",
      color: T.green, soft: T.greenSoft, borderC: T.greenBorder,
      desc: "For professionals whose work has substantial merit and benefits the United States broadly — waiving the usual job offer requirement.",
      bestFor: "STEM professionals, healthcare workers, educators, and entrepreneurs.",
      signals: [
        "Advanced degree (Master's or higher) or exceptional ability",
        "Work in an area of substantial merit",
        "Well-positioned to advance the proposed endeavor",
        "On balance, beneficial to waive the job offer requirement",
      ],
      timeline: "6–12 months (15 days with Premium Processing)",
    },
  ];

  return (
    <section id="what" style={{ padding: "100px clamp(16px, 6vw, 80px)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.04)" }} />
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel text="Two Paths, One Goal" />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: "0 0 14px", letterSpacing: "-0.02em" }}>
            What Are EB-1A & NIW?
          </h2>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>
            Both are self-petition green cards — meaning you don't need an employer to sponsor you. Here's how they compare.
          </p>
        </div>
      </Reveal>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20, maxWidth: 960, margin: "0 auto" }}>
        {cards.map((c, i) => (
          <Reveal key={c.tag} delay={i * 0.12}>
            <div style={{
              background: T.bgCard, border: T.border, borderRadius: T.radius, padding: "36px 30px",
              position: "relative", overflow: "hidden", height: "100%",
            }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, background: `radial-gradient(circle, ${c.soft}, transparent)`, pointerEvents: "none" }} />
              <div style={{
                display: "inline-block", padding: "5px 14px", borderRadius: 6, background: c.soft,
                border: `1px solid ${c.borderC}`, fontFamily: T.sans, fontSize: 12, fontWeight: 700,
                color: c.color, letterSpacing: "0.05em", marginBottom: 16,
              }}>{c.tag}</div>
              <h3 style={{ fontFamily: T.serif, fontSize: 26, fontWeight: 600, color: T.text, margin: "0 0 10px" }}>{c.title}</h3>
              <p style={{ fontFamily: T.sans, fontSize: 14, color: T.textMuted, lineHeight: 1.6, margin: "0 0 18px" }}>{c.desc}</p>
              <div style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700, color: c.color, marginBottom: 8, letterSpacing: "0.04em" }}>BEST FOR</div>
              <p style={{ fontFamily: T.sans, fontSize: 13, color: T.textMuted, margin: "0 0 18px", lineHeight: 1.5 }}>{c.bestFor}</p>
              <div style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700, color: c.color, marginBottom: 8, letterSpacing: "0.04em" }}>QUALIFICATION SIGNALS</div>
              {c.signals.map(s => (
                <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "4px 0" }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: c.color, opacity: 0.5, flexShrink: 0, marginTop: 6 }} />
                  <span style={{ fontFamily: T.sans, fontSize: 13, color: "rgba(232,226,214,0.55)", lineHeight: 1.5 }}>{s}</span>
                </div>
              ))}
              <div style={{ marginTop: 18, padding: "10px 14px", borderRadius: 8, background: "rgba(255,255,255,0.02)", border: T.border }}>
                <span style={{ fontFamily: T.sans, fontSize: 12, color: T.textFaint }}>Typical timeline: </span>
                <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: c.color }}>{c.timeline}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p style={{ textAlign: "center", marginTop: 32, fontFamily: T.sans, fontSize: 14, color: T.textFaint }}>
          Not sure which path fits you?{" "}
          <a href="#intake" style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 }}>Take the eligibility check →</a>
        </p>
      </Reveal>
    </section>
  );
}

/* ─── WHO QUALIFIES ─── */
function QualifySection({ onCTA }) {
  const criteria = [
    "Published research papers or journal articles",
    "Patents (filed or granted)",
    "Awards, prizes, or honors in your field",
    "Press or media coverage of your work",
    "Served as a peer reviewer or judge",
    "High salary relative to your field",
    "Leadership in a distinguished organization",
    "Significant citations of your work",
    "Original contributions of major significance",
    "Membership in selective professional associations",
  ];
  const [checked, setChecked] = useState(new Set());
  const toggle = (i) => setChecked(prev => {
    const n = new Set(prev);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });
  const count = checked.size;
  const msg = count === 0 ? "" : count < 3 ? "You may still qualify — let's talk." : count < 5 ? `${count} signals — that's a strong starting point!` : `${count} signals — you likely have a very strong case!`;
  const msgColor = count < 3 ? T.textMuted : count < 5 ? T.gold : T.green;

  return (
    <section id="qualify" style={{ padding: "100px clamp(16px, 6vw, 80px)", background: T.bgSoft, borderTop: "1px solid rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <SectionLabel text="Self-Assessment" color={T.teal} />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: "0 0 14px", letterSpacing: "-0.02em" }}>Do You Qualify?</h2>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.textMuted, maxWidth: 500, margin: "0 auto", lineHeight: 1.6 }}>
            EB-1A requires meeting 3 of the 10 USCIS criteria. Check everything that applies to you.
          </p>
        </div>
      </Reveal>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>
        {criteria.map((c, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <button onClick={() => toggle(i)} style={{
              display: "flex", alignItems: "center", gap: 14, width: "100%",
              padding: "14px 18px", marginBottom: 8, borderRadius: 10, cursor: "pointer",
              background: checked.has(i) ? T.goldSoft : "rgba(255,255,255,0.02)",
              border: `1px solid ${checked.has(i) ? T.goldBorder : "rgba(255,255,255,0.05)"}`,
              color: T.text, fontFamily: T.sans, fontSize: 14, fontWeight: 500, textAlign: "left",
              transition: "all 0.2s",
            }}>
              <span style={{
                width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                border: `2px solid ${checked.has(i) ? T.gold : "rgba(255,255,255,0.12)"}`,
                background: checked.has(i) ? T.gold : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, color: T.bg, fontWeight: 800, transition: "all 0.2s",
              }}>{checked.has(i) ? "✓" : ""}</span>
              {c}
            </button>
          </Reveal>
        ))}
        {msg && (
          <div style={{
            textAlign: "center", marginTop: 24, padding: "16px 20px", borderRadius: 10,
            background: count >= 3 ? (count >= 5 ? T.greenSoft : T.goldSoft) : "rgba(255,255,255,0.03)",
            border: `1px solid ${count >= 5 ? T.greenBorder : count >= 3 ? T.goldBorder : "rgba(255,255,255,0.06)"}`,
            transition: "all 0.3s",
          }}>
            <span style={{ fontFamily: T.sans, fontSize: 15, fontWeight: 600, color: msgColor }}>{msg}</span>
          </div>
        )}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={onCTA} style={{
            background: T.gold, color: T.bg, border: "none", padding: "14px 32px", borderRadius: 10,
            fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: T.sans,
            transition: "transform 0.2s, box-shadow 0.2s",
          }} onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 8px 24px rgba(212,168,83,0.2)`; }}
            onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}>
            Get a Free Case Evaluation →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── HOW WE WORK ─── */
function ProcessSection() {
  const steps = [
    { n: "01", title: "Free Discovery Call", desc: "We review your background, goals, and visa situation. You'll know within 30 minutes whether you have a case — and which path to pursue.", time: "30 min", color: T.gold },
    { n: "02", title: "Profile Audit & Strategy", desc: "Deep-dive into your CV, publications, patents, and achievements. We map every strength to USCIS criteria and identify any gaps.", time: "Week 1", color: T.teal },
    { n: "03", title: "Evidence Building", desc: "If you're close but not quite there, we help you strategically fill gaps — new publications, press coverage, recommendation letters, and more.", time: "Months 1–3", color: T.coral },
    { n: "04", title: "Petition Drafting", desc: "We write the compelling narrative, organize every exhibit, draft recommendation letters, and assemble the airtight petition package.", time: "Months 2–4", color: T.green },
    { n: "05", title: "Filing & Approval", desc: "Submit to USCIS. We handle any RFE (Request for Evidence) responses. Premium processing available for 15-day adjudication.", time: "Months 4–6+", color: T.gold },
  ];

  return (
    <section id="process" style={{ padding: "100px clamp(16px, 6vw, 80px)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel text="The Process" color={T.coral} />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: "0 0 14px" }}>How We Get You There</h2>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.textMuted, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
            From first call to green card approval — here's exactly what happens.
          </p>
        </div>
      </Reveal>
      <div style={{ maxWidth: 660, margin: "0 auto", position: "relative" }}>
        <div style={{ position: "absolute", left: 22, top: 10, bottom: 10, width: 2, background: `linear-gradient(to bottom, ${T.gold}40, ${T.teal}40, ${T.coral}40, ${T.green}40, ${T.gold}40)` }} />
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div style={{ display: "flex", gap: 24, marginBottom: 36, position: "relative" }}>
              <div style={{
                width: 46, height: 46, borderRadius: "50%", flexShrink: 0,
                background: `${s.color}12`, border: `2px solid ${s.color}50`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: T.sans, fontSize: 13, fontWeight: 800, color: s.color, zIndex: 1,
              }}>{s.n}</div>
              <div style={{ paddingTop: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontFamily: T.serif, fontSize: 21, fontWeight: 600, color: T.text, margin: 0 }}>{s.title}</h3>
                  <span style={{ fontSize: 11, fontFamily: T.sans, color: s.color, background: `${s.color}12`, padding: "3px 10px", borderRadius: 100, fontWeight: 600 }}>{s.time}</span>
                </div>
                <p style={{ fontFamily: T.sans, fontSize: 14, color: T.textMuted, margin: 0, lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── PRICING ─── */
function PricingSection({ onCTA }) {
  const tiers = [
    {
      name: "Case Evaluation", price: "Free", sub: "30-minute call",
      features: ["Honest eligibility assessment", "EB-1A vs NIW recommendation", "Roadmap overview", "No commitment"],
      cta: "Book Free Call", highlight: false, color: T.textMuted,
    },
    {
      name: "Full Filing Support", price: "Custom", sub: "Based on case complexity",
      features: ["Everything in Evaluation", "Complete petition drafting", "Evidence organization & exhibits", "Recommendation letter guidance", "RFE response support", "Priority communication"],
      cta: "Get Started", highlight: true, color: T.gold,
    },
    {
      name: "Concierge", price: "Custom", sub: "Premium, hands-on support",
      features: ["Everything in Full Filing", "Strategic evidence gap-filling", "Publication & press strategy", "Recommendation letter drafting", "Dedicated advisor", "Expedited timeline"],
      cta: "Learn More", highlight: false, color: T.green,
    },
  ];

  return (
    <section style={{ padding: "100px clamp(16px, 6vw, 80px)", background: T.bgSoft, borderTop: "1px solid rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel text="Services" color={T.green} />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: "0 0 14px" }}>Choose Your Level of Support</h2>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.textMuted, maxWidth: 460, margin: "0 auto" }}>Every engagement starts with a free call. No pressure, no commitment.</p>
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16, maxWidth: 960, margin: "0 auto" }}>
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <div style={{
              background: t.highlight ? "rgba(212,168,83,0.04)" : T.bgCard,
              border: t.highlight ? `1px solid ${T.goldBorder}` : T.border,
              borderRadius: T.radius, padding: "32px 28px", height: "100%",
              display: "flex", flexDirection: "column", position: "relative",
            }}>
              {t.highlight && <div style={{ position: "absolute", top: -1, left: 40, right: 40, height: 2, background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)` }} />}
              <div style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 700, color: t.color, letterSpacing: "0.04em", marginBottom: 8 }}>{t.name}</div>
              <div style={{ fontFamily: T.serif, fontSize: 34, fontWeight: 700, color: T.text, marginBottom: 2 }}>{t.price}</div>
              <div style={{ fontFamily: T.sans, fontSize: 13, color: T.textFaint, marginBottom: 24 }}>{t.sub}</div>
              <div style={{ flex: 1 }}>
                {t.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
                    <span style={{ color: t.highlight ? T.gold : T.green, fontSize: 14, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: T.sans, fontSize: 13, color: "rgba(232,226,214,0.55)" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={onCTA} style={{
                marginTop: 24, width: "100%", padding: "12px 0", borderRadius: 8,
                background: t.highlight ? T.gold : "rgba(255,255,255,0.05)",
                color: t.highlight ? T.bg : T.text,
                border: t.highlight ? "none" : T.border,
                fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: T.sans,
                transition: "all 0.2s",
              }} onMouseEnter={e => { if (!t.highlight) e.target.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { if (!t.highlight) e.target.style.background = "rgba(255,255,255,0.05)"; }}>
                {t.cta}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  const items = [
    { initials: "AK", name: "Amit K.", role: "ML Engineer → EB-1A Approved", field: "Artificial Intelligence", quote: "I had 6 publications but didn't think it was enough. They showed me my open-source contributions and citation count were strong evidence too. Approved with no RFE in 4 months." },
    { initials: "SP", name: "Sneha P.", role: "Biotech Researcher → NIW Approved", field: "Biotechnology", quote: "As a postdoc, I assumed I needed a company to sponsor me. The NIW path let me self-petition. The petition narrative they wrote was incredible — it connected my research to national health priorities perfectly." },
    { initials: "RM", name: "Ravi M.", role: "Data Scientist → EB-1A Approved", field: "Data Science", quote: "They helped me get two recommendation letters from people I'd never even met — top researchers who knew my published work. That was the difference maker. Premium processing, 12 days to approval." },
  ];

  return (
    <section id="stories" style={{ padding: "100px clamp(16px, 6vw, 80px)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel text="Success Stories" />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: 0 }}>They Got Their Green Cards.</h2>
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16, maxWidth: 1020, margin: "0 auto" }}>
        {items.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <div style={{ background: T.bgCard, border: T.border, borderRadius: T.radius, padding: "32px 28px", height: "100%" }}>
              <div style={{ fontFamily: T.serif, fontSize: 36, color: `${T.gold}30`, lineHeight: 1, marginBottom: 10 }}>"</div>
              <p style={{ fontFamily: T.sans, fontSize: 14, color: "rgba(232,226,214,0.6)", lineHeight: 1.7, margin: "0 0 24px", fontStyle: "italic" }}>{t.quote}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${T.gold}, ${T.green})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: T.bg, fontFamily: T.sans,
                }}>{t.initials}</div>
                <div>
                  <div style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.text }}>{t.name}</div>
                  <div style={{ fontFamily: T.sans, fontSize: 12, color: T.textFaint }}>{t.role}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQ() {
  const items = [
    { q: "Do I need a lawyer for EB-1A or NIW?", a: "While you can file pro se (on your own), most successful petitions involve professional guidance. We work alongside immigration attorneys when needed and can recommend trusted legal partners. Our role is strategy, evidence building, and petition narrative — the parts that determine approval." },
    { q: "How many of the 10 EB-1A criteria do I need?", a: "You need to meet at least 3 of the 10 criteria. Most people qualify with 3–5. You don't need all 10, and you don't need a Nobel Prize. Many professionals are surprised by how much qualifying evidence they already have." },
    { q: "I don't have publications. Can I still qualify?", a: "Absolutely. Publications are just one of 10 criteria. Patents, high salary, awards, original contributions, media coverage, and judging/reviewing roles all count. For NIW, you don't even need to meet the 10 criteria — it uses a different three-prong test." },
    { q: "What's the difference between EB-1A and NIW?", a: "EB-1A is for people at the very top of their field (think top 5–10%). NIW is for professionals whose work benefits the US national interest — it has a lower bar but can take longer. Many people qualify for both, and we'll recommend the stronger path." },
    { q: "Can I apply while on H-1B, F-1, or O-1?", a: "Yes. You can file an EB-1A or NIW self-petition regardless of your current visa status. You don't need your employer's permission, and it doesn't affect your current visa. It's completely independent." },
    { q: "How long does the whole process take?", a: "From first call to filing: typically 3–5 months. After filing, USCIS standard processing takes 6–12 months, or you can use Premium Processing for a decision in 15 business days. Total timeline: 4–6 months with premium." },
    { q: "What if I get a Request for Evidence (RFE)?", a: "RFEs are normal and not a rejection. About 30% of petitions get one. We prepare your petition to minimize this chance, and if it happens, RFE response is included in our Full Filing and Concierge packages." },
  ];
  const [open, setOpen] = useState(new Set([0, 1]));
  const toggle = (i) => setOpen(prev => {
    const n = new Set(prev);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });

  return (
    <section id="faq" style={{ padding: "100px clamp(16px, 6vw, 80px)", background: T.bgSoft, borderTop: "1px solid rgba(255,255,255,0.03)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <SectionLabel text="Common Questions" color={T.teal} />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: 0 }}>Frequently Asked Questions</h2>
        </div>
      </Reveal>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", overflow: "hidden" }}>
              <button onClick={() => toggle(i)} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
                padding: "20px 4px", background: "none", border: "none", cursor: "pointer", textAlign: "left",
              }}>
                <span style={{ fontFamily: T.sans, fontSize: 15, fontWeight: 600, color: T.text, paddingRight: 16 }}>{item.q}</span>
                <span style={{
                  fontSize: 18, color: T.textFaint, flexShrink: 0, transition: "transform 0.3s",
                  transform: open.has(i) ? "rotate(45deg)" : "rotate(0)",
                }}>+</span>
              </button>
              <div style={{
                maxHeight: open.has(i) ? 300 : 0, overflow: "hidden",
                transition: "max-height 0.4s cubic-bezier(.22,1,.36,1)",
              }}>
                <p style={{ fontFamily: T.sans, fontSize: 14, color: T.textMuted, lineHeight: 1.7, margin: 0, padding: "0 4px 20px" }}>{item.a}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── INTAKE FORM ─── */
const FORM_STEPS = [
  {
    id: "interest", q: "What are you interested in?", type: "single",
    options: [
      { v: "eb1a", l: "EB-1A (Extraordinary Ability)", icon: "🏆" },
      { v: "niw", l: "NIW (National Interest Waiver)", icon: "🇺🇸" },
      { v: "unsure", l: "Not sure — help me figure out which", icon: "🤔" },
      { v: "eval", l: "Just want a profile evaluation", icon: "📋" },
    ],
  },
  {
    id: "status", q: "What's your current immigration situation?", type: "single",
    options: [
      { v: "h1b", l: "Working in the US (H-1B, O-1, L-1, etc)", icon: "💼" },
      { v: "student", l: "On F-1 / OPT / STEM OPT", icon: "🎓" },
      { v: "abroad", l: "Outside the US, looking to move", icon: "🌍" },
      { v: "other", l: "Other situation", icon: "📌" },
    ],
  },
  {
    id: "evidence", q: "Check everything that applies to you:", type: "multi",
    options: [
      { v: "publications", l: "Published research papers or articles" },
      { v: "patents", l: "Patents (filed or granted)" },
      { v: "awards", l: "Awards or honors in my field" },
      { v: "press", l: "Press or media coverage of my work" },
      { v: "reviewer", l: "Peer reviewer or judge" },
      { v: "salary", l: "High salary relative to my field" },
      { v: "leadership", l: "Leadership in a distinguished org" },
      { v: "citations", l: "Significant citations of my work" },
      { v: "contributions", l: "Original contributions of major significance" },
      { v: "membership", l: "Membership in selective associations" },
    ],
  },
  {
    id: "field", q: "What field are you in?", type: "single",
    options: [
      { v: "software", l: "Software / AI / Data Science", icon: "💻" },
      { v: "research", l: "Research / Academia", icon: "🔬" },
      { v: "engineering", l: "Engineering", icon: "⚙️" },
      { v: "business", l: "Business / Entrepreneurship", icon: "📈" },
      { v: "healthcare", l: "Healthcare / Biotech", icon: "🧬" },
      { v: "other", l: "Other", icon: "✦" },
    ],
  },
  { id: "contact", q: "Let's get you on a call.", type: "contact" },
];

function IntakeForm({ formRef }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ interest: "", status: "", evidence: [], field: "", name: "", email: "", phone: "", linkedin: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const cur = FORM_STEPS[step];
  const progress = ((step + 1) / FORM_STEPS.length) * 100;

  const canNext = () => {
    if (cur.type === "single") return data[cur.id] !== "";
    if (cur.type === "multi") return data[cur.id]?.length > 0;
    if (cur.type === "contact") return data.name && data.email;
    return false;
  };

  const selectSingle = (v) => setData(p => ({ ...p, [cur.id]: v }));
  const toggleMulti = (v) => setData(p => {
    const arr = p[cur.id] || [];
    return { ...p, [cur.id]: arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v] };
  });

  if (submitted) {
    return (
      <section ref={formRef} id="intake" style={{ padding: "100px clamp(16px, 6vw, 80px)" }}>
        <div style={{
          maxWidth: 560, margin: "0 auto", textAlign: "center",
          background: T.greenSoft, border: `1px solid ${T.greenBorder}`,
          borderRadius: 20, padding: "56px 36px",
        }}>
          <div style={{ fontSize: 52, marginBottom: 18 }}>🎉</div>
          <h2 style={{ fontFamily: T.serif, fontSize: 30, fontWeight: 600, color: T.text, margin: "0 0 12px" }}>You're In.</h2>
          <p style={{ fontFamily: T.sans, fontSize: 15, color: T.textMuted, lineHeight: 1.6 }}>
            We'll review your profile and reach out within 24 hours to schedule your free discovery call at <strong style={{ color: T.green }}>{data.email}</strong>.
          </p>
        </div>
      </section>
    );
  }

  const inputStyle = {
    width: "100%", padding: "13px 16px", borderRadius: 10,
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
    color: T.text, fontSize: 15, fontFamily: T.sans, outline: "none", boxSizing: "border-box",
  };

  return (
    <section ref={formRef} id="intake" style={{ padding: "100px clamp(16px, 6vw, 80px)" }}>
      <Reveal>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <SectionLabel text="Get Started" color={T.gold} />
          <h2 style={{ fontFamily: T.serif, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, color: T.text, margin: 0 }}>Check Your Eligibility</h2>
        </div>
      </Reveal>

      <div style={{ maxWidth: 580, margin: "0 auto" }}>
        <div style={{ height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 100, marginBottom: 36, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${T.gold}, ${T.green})`, borderRadius: 100, transition: "width 0.5s cubic-bezier(.22,1,.36,1)" }} />
        </div>
        <div style={{ fontFamily: T.sans, fontSize: 12, color: T.textFaint, marginBottom: 10 }}>Step {step + 1} of {FORM_STEPS.length}</div>
        <h3 style={{ fontFamily: T.serif, fontSize: 25, fontWeight: 600, color: T.text, margin: "0 0 24px" }}>{cur.q}</h3>

        {cur.type === "single" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cur.options.map(o => {
              const sel = data[cur.id] === o.v;
              return (
                <button key={o.v} onClick={() => selectSingle(o.v)} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderRadius: 10,
                  cursor: "pointer", textAlign: "left",
                  background: sel ? T.goldSoft : "rgba(255,255,255,0.02)",
                  border: `1px solid ${sel ? T.goldBorder : "rgba(255,255,255,0.05)"}`,
                  color: T.text, fontFamily: T.sans, fontSize: 14, fontWeight: 500, transition: "all 0.2s",
                }}>
                  {o.icon && <span style={{ fontSize: 18 }}>{o.icon}</span>}
                  {o.l}
                  {sel && <span style={{ marginLeft: "auto", color: T.gold }}>✓</span>}
                </button>
              );
            })}
          </div>
        )}

        {cur.type === "multi" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cur.options.map(o => {
              const sel = (data[cur.id] || []).includes(o.v);
              return (
                <button key={o.v} onClick={() => toggleMulti(o.v)} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10,
                  cursor: "pointer", textAlign: "left",
                  background: sel ? T.goldSoft : "rgba(255,255,255,0.02)",
                  border: `1px solid ${sel ? T.goldBorder : "rgba(255,255,255,0.05)"}`,
                  color: T.text, fontFamily: T.sans, fontSize: 13, fontWeight: 500, transition: "all 0.2s",
                }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                    border: `2px solid ${sel ? T.gold : "rgba(255,255,255,0.12)"}`,
                    background: sel ? T.gold : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: T.bg, fontWeight: 800,
                  }}>{sel ? "✓" : ""}</span>
                  {o.l}
                </button>
              );
            })}
            {data.evidence?.length > 0 && (
              <div style={{
                textAlign: "center", marginTop: 8, padding: "10px 14px", borderRadius: 8,
                background: data.evidence.length >= 3 ? T.goldSoft : "rgba(255,255,255,0.02)",
                border: `1px solid ${data.evidence.length >= 3 ? T.goldBorder : "rgba(255,255,255,0.05)"}`,
              }}>
                <span style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: data.evidence.length >= 3 ? T.gold : T.textMuted }}>
                  {data.evidence.length >= 5 ? `${data.evidence.length} criteria — very strong case!` : data.evidence.length >= 3 ? `${data.evidence.length} criteria — solid foundation!` : `${data.evidence.length} so far — keep checking!`}
                </span>
              </div>
            )}
          </div>
        )}

        {cur.type === "contact" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { k: "name", l: "Full Name", ph: "Jane Doe", req: true },
              { k: "email", l: "Email", ph: "jane@example.com", type: "email", req: true },
              { k: "phone", l: "Phone (optional)", ph: "+1 (555) 000-0000", type: "tel" },
              { k: "linkedin", l: "LinkedIn URL (optional — helps us prep)", ph: "linkedin.com/in/janedoe" },
            ].map(f => (
              <div key={f.k}>
                <label style={{ display: "block", fontFamily: T.sans, fontSize: 12, fontWeight: 600, color: T.textMuted, marginBottom: 5 }}>
                  {f.l} {f.req && <span style={{ color: T.coral }}>*</span>}
                </label>
                <input type={f.type || "text"} placeholder={f.ph} value={data[f.k]}
                  onChange={e => setData(p => ({ ...p, [f.k]: e.target.value }))}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = `${T.gold}60`}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
              </div>
            ))}
            <div>
              <label style={{ display: "block", fontFamily: T.sans, fontSize: 12, fontWeight: 600, color: T.textMuted, marginBottom: 5 }}>
                Anything else we should know?
              </label>
              <textarea rows={3} placeholder="Your goals, timeline, questions…" value={data.notes}
                onChange={e => setData(p => ({ ...p, notes: e.target.value }))}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = `${T.gold}60`}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, gap: 12 }}>
          {step > 0 ? (
            <button onClick={() => setStep(s => s - 1)} style={{
              background: "rgba(255,255,255,0.04)", color: T.textMuted, border: T.border,
              padding: "11px 22px", borderRadius: 8, fontSize: 14, fontWeight: 600,
              cursor: "pointer", fontFamily: T.sans,
            }}>← Back</button>
          ) : <div />}
          <button
            onClick={() => { step < FORM_STEPS.length - 1 ? setStep(s => s + 1) : setSubmitted(true); }}
            disabled={!canNext()}
            style={{
              background: canNext() ? T.gold : "rgba(255,255,255,0.05)",
              color: canNext() ? T.bg : "rgba(255,255,255,0.2)",
              border: "none", padding: "11px 28px", borderRadius: 8, fontSize: 14,
              fontWeight: 700, cursor: canNext() ? "pointer" : "default",
              fontFamily: T.sans, opacity: canNext() ? 1 : 0.5, transition: "all 0.2s",
            }}>
            {step === FORM_STEPS.length - 1 ? "Submit & Book My Call →" : "Continue →"}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{
      padding: "48px clamp(16px, 6vw, 80px) 32px",
      borderTop: "1px solid rgba(255,255,255,0.04)",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16,
    }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <div style={{ width: 26, height: 26, borderRadius: 6, background: `linear-gradient(135deg, ${T.gold}, ${T.green})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, color: T.bg, fontFamily: T.serif }}>1A</div>
          <span style={{ fontFamily: T.serif, fontSize: 15, fontWeight: 700, color: T.text }}>GreenCard Path</span>
        </div>
        <p style={{ fontFamily: T.sans, fontSize: 11, color: T.textFaint, margin: 0 }}>© 2026 GreenCard Path. This is not legal advice. We are not a law firm.</p>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {["Privacy", "Terms", "Contact"].map(l => (
          <a key={l} href="#" style={{ color: T.textFaint, textDecoration: "none", fontSize: 12, fontFamily: T.sans, transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = T.text} onMouseLeave={e => e.target.style.color = T.textFaint}>{l}</a>
        ))}
      </div>
    </footer>
  );
}

/* ─── APP ─── */
export default function App() {
  const formRef = useRef(null);
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; background: ${T.bg}; }
        ::selection { background: rgba(212,168,83,0.3); }
        input::placeholder, textarea::placeholder { color: rgba(232,226,214,0.2); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @media (max-width: 640px) {
          .nav-link { display: none !important; }
        }
      `}</style>
      <Nav onCTA={scrollToForm} />
      <Hero onCTA={scrollToForm} />
      <WhatSection />
      <QualifySection onCTA={scrollToForm} />
      <ProcessSection />
      <PricingSection onCTA={scrollToForm} />
      <Testimonials />
      <FAQ />
      <IntakeForm formRef={formRef} />
      <Footer />
    </div>
  );
}
