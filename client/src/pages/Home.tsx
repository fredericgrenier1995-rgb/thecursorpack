/**
 * DESIGN PHILOSOPHY: "Terminal Craft" — Dark Brutalism Technique
 * - Background: #0D0D0D (charcoal black)
 * - Accent: #00FF41 (terminal green)
 * - Highlight: #FFB800 (amber for prices/badges)
 * - Typography: JetBrains Mono (headings) + DM Sans (body)
 * - Layout: Asymmetric, editorial, code-inspired
 * - Interactions: Glitch hover effects, 3D card tilts, terminal animations
 */

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663356598254/ZkLQ2ykaqtWB87EWqHYK5g/hero-terminal-WkxVdhJkUJudwXfzDMFLm8.webp";
const CURSOR_RULES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663356598254/ZkLQ2ykaqtWB87EWqHYK5g/product-cursor-rules-NxRkTebW662gY7rsByEhoJ.webp";
const CHEATSHEETS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663356598254/ZkLQ2ykaqtWB87EWqHYK5g/product-cheatsheets-kHBrDMox3nP4UrFWmpx5uT.webp";
const CHECKLIST_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663356598254/ZkLQ2ykaqtWB87EWqHYK5g/product-checklist-bPtLc5WVYZdamgMv4sJqvo.webp";

// Lemon Squeezy checkout URLs — replace with your actual product URLs
const CHECKOUT_URLS = {
  cursorRules: "https://vibecoder.lemonsqueezy.com/buy/cursor-rules-pack",
  cheatSheets: "https://vibecoder.lemonsqueezy.com/buy/ai-dev-cheat-sheets",
  checklist: "https://vibecoder.lemonsqueezy.com/buy/saas-launch-checklist",
  bundle: "https://vibecoder.lemonsqueezy.com/buy/vibe-coders-toolkit-bundle",
};

const terminalLines = [
  "> initializing vibe_coder_toolkit...",
  "> loading 100 cursor rules... ✓",
  "> importing ai_dev_cheat_sheets... ✓",
  "> mounting saas_launch_checklist... ✓",
  "> productivity +340% detected",
  "> ready to ship faster. 🚀",
];

function TerminalAnimation() {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (currentLine >= terminalLines.length) {
      setDone(true);
      return;
    }
    const line = terminalLines[currentLine];
    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setCurrentChar((c) => c + 1);
      }, 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, done]);

  const currentText = done ? "" : terminalLines[currentLine]?.slice(0, currentChar) ?? "";

  return (
    <div className="font-mono text-sm text-green-400 bg-black/60 border border-green-900/50 rounded p-4 w-full max-w-lg backdrop-blur-sm">
      {lines.map((l, i) => (
        <div key={i} className="opacity-70">{l}</div>
      ))}
      {!done && (
        <div>
          {currentText}
          <span className="animate-pulse bg-green-400 text-green-400 ml-0.5">█</span>
        </div>
      )}
      {done && (
        <div className="text-green-300 mt-1">
          <span className="animate-pulse bg-green-400 text-green-400">█</span>
        </div>
      )}
    </div>
  );
}

function StatCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.div
        className="font-mono text-4xl font-bold text-green-400"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {value}
      </motion.div>
      <div className="text-zinc-400 text-sm mt-1 font-sans">{label}</div>
    </div>
  );
}

interface ProductCardProps {
  image: string;
  badge?: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  features: string[];
  ctaLabel: string;
  ctaUrl: string;
  highlight?: boolean;
}

function ProductCard({ image, badge, title, description, price, originalPrice, features, ctaLabel, ctaUrl, highlight }: ProductCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  };

  return (
    <motion.div
      className={`relative flex flex-col rounded-lg overflow-hidden border transition-all duration-300 ${
        highlight
          ? "border-green-400/60 bg-zinc-900/80 shadow-[0_0_30px_rgba(0,255,65,0.15)]"
          : "border-zinc-700/50 bg-zinc-900/50"
      }`}
      style={{ transformStyle: "preserve-3d", transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {badge && (
        <div className="absolute top-3 right-3 z-10 bg-amber-400 text-black text-xs font-mono font-bold px-2 py-1 rounded">
          {badge}
        </div>
      )}
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-mono text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm mb-4 font-sans leading-relaxed">{description}</p>
        <ul className="space-y-2 mb-6 flex-1">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-300 font-sans">
              <span className="text-green-400 font-mono mt-0.5 shrink-0">✓</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-mono text-3xl font-bold text-green-400">{price}</span>
          {originalPrice && (
            <span className="font-mono text-lg text-zinc-500 line-through">{originalPrice}</span>
          )}
          <span className="text-zinc-500 text-sm font-sans">USD · one-time</span>
        </div>
        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`block text-center font-mono font-bold py-3 px-6 rounded transition-all duration-200 text-sm ${
            highlight
              ? "bg-green-400 text-black hover:bg-green-300 hover:shadow-[0_0_20px_rgba(0,255,65,0.4)]"
              : "border border-green-400/60 text-green-400 hover:bg-green-400/10"
          }`}
        >
          {ctaLabel} →
        </a>
      </div>
    </motion.div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-zinc-800">
      <button
        className="w-full flex justify-between items-center py-4 text-left font-mono text-sm text-zinc-200 hover:text-green-400 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span className="text-green-400 text-lg ml-4">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-zinc-400 text-sm font-sans leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const productsRef = useRef(null);
  const productsInView = useInView(productsRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/90 backdrop-blur-sm border-b border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-mono text-green-400 font-bold text-sm tracking-widest">
            &gt; VIBE_CODER_TOOLKIT
          </span>
          <a
            href={CHECKOUT_URLS.bundle}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs bg-green-400 text-black px-4 py-2 rounded font-bold hover:bg-green-300 transition-colors"
          >
            GET THE BUNDLE $39
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-14 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/40 via-transparent to-[#0D0D0D]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left: 3/5 */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block font-mono text-xs text-amber-400 border border-amber-400/40 bg-amber-400/10 px-3 py-1 rounded mb-6">
                🚀 LAUNCH OFFER — SAVE $11 ON THE BUNDLE
              </div>
              <h1 className="font-mono text-5xl lg:text-7xl font-black leading-none text-white mb-6">
                SHIP
                <br />
                <span className="text-green-400">FASTER.</span>
                <br />
                BREAK
                <br />
                NOTHING.
              </h1>
              <p className="font-sans text-zinc-300 text-lg leading-relaxed mb-8 max-w-lg">
                The complete toolkit for developers who build with AI. 100 battle-tested Cursor Rules, AI dev cheat sheets, and a SaaS launch system — everything you need to go from idea to shipped.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={CHECKOUT_URLS.bundle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold bg-green-400 text-black px-8 py-4 rounded text-sm hover:bg-green-300 hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all duration-200"
                >
                  GET THE BUNDLE — $39 →
                </a>
                <a
                  href="#products"
                  className="font-mono font-bold border border-zinc-600 text-zinc-300 px-8 py-4 rounded text-sm hover:border-green-400/50 hover:text-green-400 transition-all duration-200"
                >
                  SEE WHAT'S INSIDE
                </a>
              </div>
              <p className="font-sans text-zinc-500 text-xs mt-4">
                Instant download · No subscription · Lifetime access
              </p>
            </motion.div>
          </div>

          {/* Right: 2/5 */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <TerminalAnimation />
            <div className="mt-6 grid grid-cols-3 gap-4">
              <StatCounter value="100" label="Cursor Rules" />
              <StatCounter value="3" label="Cheat Sheets" />
              <StatCounter value="50+" label="Checklist Items" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL PROOF STRIP ── */}
      <div className="border-y border-zinc-800/50 bg-zinc-900/30 py-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-6 items-center justify-center text-zinc-400 text-xs font-mono">
          <span>✓ Works with Cursor.sh</span>
          <span className="text-zinc-700">|</span>
          <span>✓ Compatible VS Code + Copilot</span>
          <span className="text-zinc-700">|</span>
          <span>✓ 10 stacks covered</span>
          <span className="text-zinc-700">|</span>
          <span>✓ Instant ZIP download</span>
          <span className="text-zinc-700">|</span>
          <span>✓ Secure via Lemon Squeezy</span>
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <section id="products" className="py-24 max-w-6xl mx-auto px-6" ref={productsRef}>
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={productsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="font-mono text-green-400 text-sm mb-3">// PRODUCTS</div>
          <h2 className="font-mono text-4xl font-black text-white">
            THREE TOOLS.<br />ONE MISSION.
          </h2>
          <p className="font-sans text-zinc-400 mt-4 max-w-xl">
            Each product is designed to eliminate a specific bottleneck in your AI-assisted development workflow. Buy individually or save with the bundle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ProductCard
              image={CURSOR_RULES_IMG}
              title="100 Cursor Rules Pro Pack"
              description="Stop configuring. Start shipping. 100 battle-tested .cursorrules files organized by stack — drop one in your project and watch the AI become your senior dev."
              price="$19"
              features={[
                "10 technology categories covered",
                "Frontend, Backend, Mobile, DevOps, AI/ML",
                "Security & Architecture patterns",
                "Instant ZIP download",
                "Works with Cursor.sh & VS Code",
              ]}
              ctaLabel="BUY NOW"
              ctaUrl={CHECKOUT_URLS.cursorRules}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ProductCard
              image={CHEATSHEETS_IMG}
              title="AI Dev Cheat Sheet Bundle"
              description="The reference you'll actually use. Prompt engineering formulas, Cursor shortcuts, GitHub Copilot tips, and architecture prompts — all in one printable PDF."
              price="$12"
              features={[
                "ChatGPT / Claude prompt formulas",
                "Cursor.sh keyboard shortcuts",
                "GitHub Copilot workflow guide",
                "Architecture bootstrap prompts",
                "Printable A4 format",
              ]}
              ctaLabel="BUY NOW"
              ctaUrl={CHECKOUT_URLS.cheatSheets}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <ProductCard
              image={CHECKLIST_IMG}
              title="SaaS Launch Checklist System"
              description="Never miss a critical step again. The complete 3-phase launch system used by indie hackers to go from 'almost ready' to 'live and selling' without the panic."
              price="$19"
              features={[
                "Pre-launch, Launch Day, Post-launch phases",
                "50+ actionable checklist items",
                "Pricing page template included",
                "Analytics & monitoring setup guide",
                "Distribution strategy checklist",
              ]}
              ctaLabel="BUY NOW"
              ctaUrl={CHECKOUT_URLS.checklist}
            />
          </motion.div>
        </div>

        {/* ── BUNDLE CTA ── */}
        <motion.div
          className="mt-12 border border-green-400/40 bg-green-400/5 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={productsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div>
            <div className="font-mono text-xs text-amber-400 mb-2">⚡ BEST VALUE</div>
            <h3 className="font-mono text-2xl font-black text-white">The Vibe Coder's Toolkit Bundle</h3>
            <p className="font-sans text-zinc-400 text-sm mt-2">All 3 products. One download. Save $11 vs buying separately.</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <div className="font-mono text-zinc-500 line-through text-lg">$50</div>
              <div className="font-mono text-green-400 text-4xl font-black">$39</div>
            </div>
            <a
              href={CHECKOUT_URLS.bundle}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-bold bg-green-400 text-black px-8 py-4 rounded text-sm hover:bg-green-300 hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all duration-200 whitespace-nowrap"
            >
              GET THE BUNDLE →
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── WHY IT WORKS ── */}
      <section className="py-24 border-t border-zinc-800/50 bg-zinc-900/20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="font-mono text-green-400 text-sm mb-3">// WHY_IT_WORKS</div>
          <h2 className="font-mono text-4xl font-black text-white mb-12">
            THE PROBLEM WITH<br />VIBE CODING TODAY
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚠️",
                title: "The AI Forgets Your Stack",
                desc: "Without a .cursorrules file, the AI defaults to generic patterns. It uses deprecated libraries, ignores your conventions, and generates code you have to rewrite anyway.",
                fix: "100 Cursor Rules Pro Pack fixes this.",
              },
              {
                icon: "🧠",
                title: "You're Not Getting The Most From AI",
                desc: "Most developers use AI like a search engine. With the right prompt formulas, you can use it like a senior engineer who knows your entire codebase.",
                fix: "AI Dev Cheat Sheet Bundle fixes this.",
              },
              {
                icon: "🚀",
                title: "Launches Fail From Forgotten Details",
                desc: "You built something great. Then you forgot to set up error monitoring, or the payment flow broke in production, or you launched at the wrong time.",
                fix: "SaaS Launch Checklist System fixes this.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="border-l-2 border-green-400/30 pl-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-mono text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="font-sans text-zinc-400 text-sm leading-relaxed mb-3">{item.desc}</p>
                <p className="font-mono text-green-400 text-xs">{item.fix}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="font-mono text-green-400 text-sm mb-3">// TESTIMONIALS</div>
        <h2 className="font-mono text-3xl font-black text-white mb-12">WHAT DEVELOPERS SAY</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "The Next.js cursor rules alone saved me 3 hours on my last project. The AI stopped suggesting Pages Router patterns and started writing proper App Router code.",
              name: "Alex R.",
              role: "Indie Hacker",
            },
            {
              quote: "I've been vibe coding for 6 months and this is the first time I felt like the AI actually understood my project. The security rules are especially solid.",
              name: "Marcus T.",
              role: "Fullstack Dev",
            },
            {
              quote: "Used the SaaS launch checklist for my first product launch. Caught 4 critical issues I would have missed. Worth every penny.",
              name: "Sarah K.",
              role: "Solo Founder",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="text-green-400 font-mono text-lg mb-3">"</div>
              <p className="font-sans text-zinc-300 text-sm leading-relaxed mb-4">{t.quote}</p>
              <div>
                <div className="font-mono text-white text-sm font-bold">{t.name}</div>
                <div className="font-sans text-zinc-500 text-xs">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── VIDEO DEMO ── */}
      <section className="py-24 border-t border-zinc-800/50 bg-zinc-900/20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="font-mono text-green-400 text-sm mb-3">// DEMO</div>
          <h2 className="font-mono text-3xl font-black text-white mb-4">SEE IT IN ACTION</h2>
          <p className="font-sans text-zinc-400 mb-10 max-w-xl">
            Watch how dropping a single .cursorrules file transforms the AI's output — from generic boilerplate to production-ready code that matches your exact stack.
          </p>
          <div className="relative w-full aspect-video bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-green-400/50 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-400 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="font-mono text-zinc-500 text-sm">// demo video coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 border-t border-zinc-800/50 bg-zinc-900/20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="font-mono text-green-400 text-sm mb-3">// FAQ</div>
          <h2 className="font-mono text-3xl font-black text-white mb-10">COMMON QUESTIONS</h2>
          <div className="space-y-0">
            {[
              {
                q: "What exactly is a .cursorrules file?",
                a: "A .cursorrules file is a configuration file you place at the root of your project. It gives the Cursor AI editor specific instructions about your codebase — your tech stack, coding conventions, preferred libraries, and architectural patterns. The AI reads this file before every response, making it dramatically more accurate and relevant.",
              },
              {
                q: "Do these rules work with VS Code + GitHub Copilot?",
                a: "Yes. While the files are named .cursorrules, the content is plain text instructions that can be adapted for any AI coding tool. For VS Code with Copilot, you can paste the relevant rules into a comment at the top of your file or use a .github/copilot-instructions.md file.",
              },
              {
                q: "Is this a subscription?",
                a: "No. This is a one-time purchase. You pay once and get lifetime access to the files. No recurring charges, no account required after purchase.",
              },
              {
                q: "What format are the files delivered in?",
                a: "You receive a ZIP archive containing all files. The Cursor Rules are plain text .cursorrules files. The Cheat Sheets and Checklists are PDF files formatted for both screen reading and printing.",
              },
              {
                q: "Is there a refund policy?",
                a: "Yes. If you're not satisfied within 7 days of purchase, contact us for a full refund. No questions asked.",
              },
            ].map((item, i) => (
              <FaqItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 to-[#0D0D0D]" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="font-mono text-green-400 text-sm mb-4">// FINAL_CTA</div>
          <h2 className="font-mono text-5xl font-black text-white mb-6">
            STOP FIGHTING<br />YOUR AI TOOLS.
          </h2>
          <p className="font-sans text-zinc-300 text-lg mb-10 leading-relaxed">
            Every hour you spend configuring, debugging AI hallucinations, or forgetting launch steps is an hour not shipping. Get the toolkit and get back to building.
          </p>
          <a
            href={CHECKOUT_URLS.bundle}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-mono font-black bg-green-400 text-black px-12 py-5 rounded text-base hover:bg-green-300 hover:shadow-[0_0_50px_rgba(0,255,65,0.6)] transition-all duration-200"
          >
            GET THE VIBE CODER'S TOOLKIT — $39 →
          </a>
          <p className="font-sans text-zinc-500 text-sm mt-4">
            One-time payment · Instant download · 7-day money-back guarantee
          </p>
        </div>
      </section>

      {/* ── AFFILIATE ── */}
      <section className="py-16 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="border border-zinc-700/50 rounded-xl p-8 bg-zinc-900/30 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="font-mono text-amber-400 text-xs mb-2">// AFFILIATE_PROGRAM</div>
              <h3 className="font-mono text-xl font-black text-white mb-2">Earn 30% per sale</h3>
              <p className="font-sans text-zinc-400 text-sm leading-relaxed">
                Share the toolkit with your audience and earn 30% commission on every sale — automatically tracked and paid out via Lemon Squeezy. No minimum payout. No expiry.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="https://vibecoder.lemonsqueezy.com/affiliates"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono font-bold border border-amber-400/60 text-amber-400 px-6 py-3 rounded text-sm hover:bg-amber-400/10 transition-colors"
              >
                JOIN AFFILIATE PROGRAM →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-zinc-800/50 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-zinc-500 text-xs">&gt; VIBE_CODER_TOOLKIT © 2026</span>
          <div className="flex gap-6 text-zinc-500 text-xs font-sans">
            <span>Payments secured by Lemon Squeezy</span>
            <span>·</span>
            <a href="mailto:support@vibecoder.tools" className="hover:text-green-400 transition-colors">
              support@vibecoder.tools
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
