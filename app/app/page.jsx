// app/page.jsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const content = {
  hero: {
    name: "RJ Kesav Chandar",
    tagline: "Data & AI Governance · Blockchain Research · Technical Writing",
    location: "Munich, Germany",
    email: "rijkesavchandar@gmail.com",
    phone: "+49 176 59164266",
  },
  about:
    "MSc Data and Society student at TUM with a computer science background and experience in blockchain, digital marketing, research and startup operations. Interested in the social, regulatory and behavioural dimensions of data and emerging technologies.",
  governance: {
    intro:
      "Positioning for data governance, AI governance and regulatory analysis roles — grounded in TUM's Data and Society curriculum and hands-on GDPR research.",
    roles: [
      { title: "AI Governance Analyst", fit: "AI Act, risk classification, model documentation" },
      { title: "Data Governance Specialist", fit: "Data lineage, metadata, quality frameworks" },
      { title: "Privacy & Data Protection Analyst", fit: "GDPR, international transfers, DPIAs" },
      { title: "Regulatory Affairs (AI / Data)", fit: "EU AI Act, DSA, DMA compliance mapping" },
      { title: "Policy Researcher", fit: "Socio-technical and behavioural dimensions of data" },
      { title: "Responsible AI Consultant", fit: "Ethics, audits, governance-by-design" },
    ],
    evidence: [
      {
        title: "International Transfer Regulations Assessment",
        detail:
          "Assesses international transfers under GDPR Articles 45–49 — a core deliverable for privacy and data protection roles.",
        link: "https://github.com/Zenzerezisko/International-transfer-regulations-assessment",
      },
      {
        title: "Data Regulation & Law",
        detail:
          "Repository on data regulation and law — direct evidence of regulatory research capability.",
        link: "https://github.com/Zenzerezisko/Data_regulation_and_law",
      },
    ],
  },
  research: [
    {
      title: "Polygon-Based Carbon Credit Marketplace with ERC-1155 Trading & Soulbound NFT (ERC-721) Retirement",
      venue: "ICCETSP 2025 — Best Paper Award",
      year: "2025",
      description:
        "Blockchain-powered carbon credit marketplace on Polygon. ERC-1155 for fractionalized trading, Soulbound ERC-721 NFTs for verifiable retirement proof, IPFS for decentralized metadata storage.",
      tags: ["Polygon", "ERC-1155", "ERC-721", "Soulbound NFTs", "IPFS", "Carbon Credits"],
      link: "https://github.com/Zenzerezisko/carbon-credit-marketplace",
    },
    {
      title: "Blockchain Healthcare Data Integrity System",
      venue: "IJRAR — Published",
      year: "2024",
      description:
        "Solidity/Ethereum Sepolia prototype for tamper-resistant healthcare data with cryptographic verification and transparent validation of records.",
      tags: ["Ethereum", "Solidity", "Healthcare", "Data Integrity"],
      link: "#",
    },
  ],
  writing: [
    { title: "Phyken Network — Medium", link: "https://phyken.medium.com/", detail: "Blockchain and incentivized testnet writing" },
    { title: "X / Twitter", link: "https://x.com/rjkesavchandar", detail: "DeFi, Web3, and community content" },
  ],
  marketing: [
    { role: "Social Media Manager", company: "Xyra Labs", period: "Mar 2025 – Feb 2026", detail: "Led official X content strategy — 2M+ impressions. Ran DeFi and trading campaigns." },
    { role: "Marketing Lead & Content Writer", company: "Caddy Finance", period: "Jan 2025 – Sep 2025", detail: "Created TradFi/DeFi content. Supported campaigns, investor outreach, partner coordination." },
    { role: "Technical Content Writer Intern", company: "KoinBX", period: "Oct 2024 – Nov 2024", detail: "Prepared technical documentation covering the entire workflow of the firm." },
    { role: "Market Research Analyst Intern", company: "Mechlae", period: "Jan 2024 – Sep 2024", detail: "Reviewed 800+ funding applications and identified opportunities worth INR 50 lakh." },
  ],
  community: [
    { name: "Defy25", detail: "Built crowdfunding with Aptos — 2nd Prize, Aptos track", year: "2025" },
    { name: "START Munich", detail: "AI agentic procurement for the Lio track", year: "2025" },
    { name: "HackerHouse Goa", detail: "Lead Organiser — 200+ participants", year: "2024" },
    { name: "HackerHouse Bengaluru", detail: "Core Organiser", year: "2025" },
    { name: "OnchAIn Island Hackathon", detail: "Lead Organiser — 200+ participants", year: "2025" },
  ],
  experience: [
    { role: "Junior Web Developer", company: "LedgerBooks", period: "Dec 2024 – Feb 2025", detail: "Built Node.js workflows to retrieve TRON transactions and store structured data in MongoDB." },
    { role: "Regional Lead, Chennai", company: "Qoneqt", period: "Sep 2024 – Dec 2024", detail: "Organised events, supported community engagement and user onboarding." },
  ],
  skills: ["Python", "JavaScript", "Solidity", "Blockchain & Web3", "Technical Writing", "Market Research", "Content Strategy", "Community Building", "Project & Event Coordination", "GDPR", "Data Governance"],
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export default function Home() {
  const [dark, setDark] = useState(true);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const t = dark
    ? {
        bg: "bg-[#0a0a0a] text-white",
        card: "border-neutral-800",
        cardHover: "hover:border-emerald-500/50",
        subtle: "text-neutral-400",
        faint: "text-neutral-500",
        border: "border-neutral-900",
        accent: "text-emerald-400",
        accentBg: "bg-emerald-500",
      }
    : {
        bg: "bg-white text-black",
        card: "border-neutral-200",
        cardHover: "hover:border-emerald-600/50",
        subtle: "text-neutral-600",
        faint: "text-neutral-500",
        border: "border-neutral-200",
        accent: "text-emerald-600",
        accentBg: "bg-emerald-600",
      };

  return (
    <main className={`min-h-screen ${t.bg} overflow-x-hidden selection:bg-emerald-400/30 transition-colors duration-500`}>
      {/* cursor glow (dark only) */}
      {dark && (
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-transform duration-300"
          style={{
            background: `radial-gradient(600px circle at ${cursor.x}px ${cursor.y}px, rgba(16,185,129,0.08), transparent 60%)`,
          }}
        />
      )}

      {/* toggle */}
      <button
        onClick={() => setDark(!dark)}
        className={`fixed top-6 right-6 z-50 px-4 py-2 rounded-full border ${t.card} text-sm backdrop-blur-md transition`}
        aria-label="Toggle theme"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-5xl">
          <motion.p variants={fadeUp} className={`${t.accent} font-mono text-sm tracking-widest uppercase mb-4`}>
            {content.hero.location}
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight">
            {content.hero.name.split(" ").map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.p variants={fadeUp} className={`mt-6 text-lg md:text-2xl ${t.subtle} max-w-2xl`}>
            {content.hero.tagline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${content.hero.email}`} className={`px-6 py-3 ${t.accentBg} text-black font-semibold rounded-full hover:opacity-90 transition`}>
              Get in touch
            </a>
            <a href="#governance" className={`px-6 py-3 border ${t.card} rounded-full hover:border-emerald-500 transition`}>
              Governance fit
            </a>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${t.faint}`}>
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="w-px h-8 bg-gradient-to-b from-neutral-500 to-transparent" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="About" t={t}>
        <motion.p variants={fadeUp} className={`text-xl md:text-2xl ${t.subtle} leading-relaxed max-w-3xl`}>
          {content.about}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-2">
          {content.skills.map((s) => (
            <span key={s} className={`px-4 py-2 border ${t.card} rounded-full text-sm ${t.faint} hover:border-emerald-500 hover:text-emerald-500 transition`}>
              {s}
            </span>
          ))}
        </motion.div>
      </Section>

      {/* GOVERNANCE */}
      <Section id="governance" title="Data & AI Governance" t={t}>
        <motion.p variants={fadeUp} className={`text-lg ${t.subtle} max-w-3xl mb-10`}>
          {content.governance.intro}
        </motion.p>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {content.governance.roles.map((r, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} className={`p-6 border ${t.card} rounded-2xl ${t.cardHover} transition`}>
              <h3 className="font-bold text-lg mb-2">{r.title}</h3>
              <p className={`${t.faint} text-sm`}>{r.fit}</p>
            </motion.div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {content.governance.evidence.map((e, i) => (
            <motion.a key={i} href={e.link} target="_blank" rel="noopener noreferrer" variants={fadeUp} whileHover={{ y: -4 }} className={`p-6 border ${t.card} rounded-2xl ${t.cardHover} transition block`}>
              <h3 className="font-bold text-lg mb-2">{e.title}</h3>
              <p className={`${t.subtle} text-sm`}>{e.detail}</p>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* RESEARCH */}
      <Section id="research" title="Research & Writing" t={t}>
        <div className="space-y-8 mb-16">
          {content.research.map((r, i) => (
            <motion.a key={i} href={r.link} variants={fadeUp} whileHover={{ x: 8 }} className={`block p-8 border ${t.card} rounded-2xl ${t.cardHover} transition group`}>
              <div className="flex flex-wrap items-baseline gap-3 mb-3">
                <span className={`${t.accent} font-mono text-sm`}>{r.year}</span>
                <span className={`${t.faint} text-sm`}>{r.venue}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-emerald-500 transition">{r.title}</h3>
              <p className={`${t.subtle} leading-relaxed mb-4`}>{r.description}</p>
              <div className="flex flex-wrap gap-2">
                {r.tags.map((tag) => (
                  <span key={tag} className={`text-xs px-3 py-1 border ${t.card} rounded-full ${t.faint}`}>{tag}</span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
        <h3 className="font-mono text-sm tracking-widest uppercase text-emerald-500 mb-6">Articles & Writing</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {content.writing.map((w, i) => (
            <motion.a key={i} href={w.link} target="_blank" rel="noopener noreferrer" variants={fadeUp} whileHover={{ y: -4 }} className={`p-8 border ${t.card} rounded-2xl ${t.cardHover} transition group`}>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-emerald-500 transition">{w.title}</h3>
              <p className={t.subtle}>{w.detail}</p>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* MARKETING */}
      <Section id="marketing" title="Marketing & Content" t={t}>
        <div className="space-y-6">
          {content.marketing.map((m, i) => (
            <motion.div key={i} variants={fadeUp} className={`grid md:grid-cols-12 gap-4 p-6 border-b ${t.border} transition`}>
              <div className={`md:col-span-3 ${t.accent} font-mono text-sm`}>{m.period}</div>
              <div className="md:col-span-4">
                <h3 className="font-semibold text-lg">{m.role}</h3>
                <p className={t.faint}>{m.company}</p>
              </div>
              <div className={`md:col-span-5 ${t.subtle}`}>{m.detail}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* COMMUNITY */}
      <Section id="community" title="Community & Leadership" t={t}>
        <div className="grid md:grid-cols-2 gap-6">
          {content.community.map((h, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} className={`p-6 border ${t.card} rounded-2xl ${t.cardHover} transition`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{h.name}</h3>
                <span className={`${t.accent} font-mono text-sm`}>{h.year}</span>
              </div>
              <p className={t.subtle}>{h.detail}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ENGINEERING */}
      <Section id="experience" title="Engineering" t={t}>
        <div className="space-y-6">
          {content.experience.map((e, i) => (
            <motion.div key={i} variants={fadeUp} className={`grid md:grid-cols-12 gap-4 p-6 border-b ${t.border}`}>
              <div className={`md:col-span-3 ${t.accent} font-mono text-sm`}>{e.period}</div>
              <div className="md:col-span-4">
                <h3 className="font-semibold text-lg">{e.role}</h3>
                <p className={t.faint}>{e.company}</p>
              </div>
              <div className={`md:col-span-5 ${t.subtle}`}>{e.detail}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact" t={t}>
        <motion.div variants={fadeUp} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <a href={`mailto:${content.hero.email}`} className="block text-2xl md:text-4xl font-bold hover:text-emerald-500 transition">{content.hero.email}</a>
            <p className={t.faint}>{content.hero.phone}</p>
            <p className={t.faint}>{content.hero.location}</p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <a href="https://github.com/Zenzerezisko" target="_blank" className={`px-6 py-3 border ${t.card} rounded-full hover:border-emerald-500 transition`}>GitHub</a>
            <a href="https://x.com/rjkesavchandar" target="_blank" className={`px-6 py-3 border ${t.card} rounded-full hover:border-emerald-500 transition`}>X</a>
            <a href="https://phyken.medium.com/" target="_blank" className={`px-6 py-3 border ${t.card} rounded-full hover:border-emerald-500 transition`}>Medium</a>
          </div>
        </motion.div>
      </Section>

      <footer className={`px-6 md:px-16 py-12 border-t ${t.border} ${t.faint} text-sm`}>
        © {new Date().getFullYear()} RJ Kesav Chandar — Built with Next.js + Framer Motion
      </footer>
    </main>
  );
}

function Section({ id, title, children, t }) {
  return (
    <section id={id} className={`px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t ${t.border}`}>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
        <motion.h2 variants={fadeUp} className={`text-sm font-mono tracking-widest uppercase ${t.accent} mb-12`}>{title}</motion.h2>
        {children}
      </motion.div>
    </section>
  );
}