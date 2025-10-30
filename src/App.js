import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, BarChart3, ArrowRight, Building2, Users2, LineChart, Layers, Globe2, Rocket, HandCoins, Landmark, Sparkles, BookOpenText, Download, Settings2, Navigation, Wallet2, CircleDollarSign, Lock, Flame, CreditCard, Gift, Share2, ReceiptText, PieChart, TrendingUp } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart as RePieChart, Pie, Cell } from "recharts";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./components/ui/card";

/**
 * SeedCircle — Investor-Facing Landing Page
 * Tagline: "Invest Together. Grow Together."
 *
 * Notes:
 * - TailwindCSS utility classes are used for styling.
 * - Framer Motion drives micro-animations.
 * - Recharts renders simple, tasteful charts for the investor story.
 * - shadcn/ui components provide consistent cards & buttons.
 * - Color theme: emerald/teal accents on deep-slate backgrounds.
 */

const palette = {
  bg: "bg-slate-950",
  card: "bg-slate-900/70",
  text: "text-slate-200",
  subtext: "text-slate-400",
  brand: "text-emerald-400",
  brandBg: "bg-emerald-500",
  brandRing: "ring-emerald-500/30",
  accent: "text-teal-300",
};

const kpiData = [
  { month: "Jan", investors: 320, aum: 220 },
  { month: "Feb", investors: 560, aum: 450 },
  { month: "Mar", investors: 900, aum: 820 },
  { month: "Apr", investors: 1400, aum: 1260 },
  { month: "May", investors: 2100, aum: 1910 },
  { month: "Jun", investors: 3000, aum: 2750 },
];

const mixData = [
  { name: "Equity", value: 45 },
  { name: "Revenue-Share", value: 30 },
  { name: "Debt", value: 25 },
];

const COLORS = ["#34d399", "#2dd4bf", "#60a5fa"]; // emerald, teal, blue

const Feature = ({ icon: Icon, title, children }) => (
  <Card className={`border-slate-800 ${palette.card} text-left rounded-2xl shadow-lg`}> 
    <CardHeader className="space-y-1">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-full bg-emerald-500/10 ring-2 ring-emerald-500/20">
          <Icon className="w-5 h-5 text-emerald-400" />
        </div>
        <CardTitle className="text-slate-100 tracking-tight">{title}</CardTitle>
      </div>
      <CardDescription className="text-slate-400"/>
    </CardHeader>
    <CardContent className={`text-sm ${palette.text} leading-relaxed`}>{children}</CardContent>
  </Card>
);

const Stat = ({ value, label }) => (
  <div className="p-4 rounded-2xl bg-slate-900/60 ring-1 ring-white/5">
    <div className="text-3xl font-semibold text-emerald-400">{value}</div>
    <div className="text-slate-400 text-sm mt-1">{label}</div>
  </div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="max-w-3xl mx-auto text-center">
    <div className="text-emerald-400 uppercase tracking-widest text-xs font-semibold">{eyebrow}</div>
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-100 mt-2">{title}</h2>
    {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
  </div>
);

const TimelineItem = ({ title, caption, index }) => (
  <div className="relative pl-10">
    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-emerald-400" />
    <h4 className="text-slate-100 font-medium">{index}. {title}</h4>
    <p className="text-slate-400 text-sm">{caption}</p>
  </div>
);

function LiquidityDiagram() {
  // Simple SVG flow for exits
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-slate-900/60 ring-1 ring-white/5 p-6">
      <svg viewBox="0 0 980 220" className="w-full h-[220px]">
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="#34d399" />
          </marker>
        </defs>
        {/* Nodes */}
        <rect x="20" y="40" width="200" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="120" y="75" textAnchor="middle" className="fill-slate-200 text-[14px]">Investor Buys</text>
        <text x="120" y="92" textAnchor="middle" className="fill-emerald-400 text-[12px]">Equity / Debt / Rev-Share</text>

        <rect x="280" y="20" width="200" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="380" y="55" textAnchor="middle" className="fill-slate-200 text-[14px]">Secondary Market</text>

        <rect x="280" y="120" width="200" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="380" y="155" textAnchor="middle" className="fill-slate-200 text-[14px]">Scheduled Buy-backs</text>

        <rect x="540" y="20" width="200" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="640" y="55" textAnchor="middle" className="fill-slate-200 text-[14px]">Tender Offers</text>

        <rect x="540" y="120" width="200" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="640" y="155" textAnchor="middle" className="fill-slate-200 text-[14px]">Dividends / Rev Payouts</text>

        <rect x="800" y="70" width="160" height="60" rx="12" className="fill-slate-800 stroke-emerald-400" strokeWidth="1.5"/>
        <text x="880" y="105" textAnchor="middle" className="fill-slate-200 text-[14px]">Issuer Exit (M&A / IPO)</text>

        {/* Arrows */}
        <line x1="220" y1="70" x2="280" y2="50" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="220" y1="70" x2="280" y2="150" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="480" y1="50" x2="540" y2="50" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="480" y1="150" x2="540" y2="150" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="740" y1="50" x2="800" y2="100" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="740" y1="150" x2="800" y2="100" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
      <p className="text-slate-400 text-sm mt-2">Multiple exit paths improve liquidity certainty compared to most crowdfunding platforms.</p>
    </div>
  );
}

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300 ring-1 ring-emerald-500/20">{children}</span>
);

export default function SeedCircleLanding() {
  return (
    <div className={`${palette.bg} ${palette.text} min-h-screen`}> 
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/70 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 grid place-items-center text-slate-950 font-bold">SC</div>
            <div>
              <div className="font-semibold tracking-tight text-slate-100">SeedCircle</div>
              <div className="text-[11px] text-slate-400 -mt-1">Invest Together. Grow Together.</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#features" className="hover:text-emerald-300">Features</a>
            <a href="#liquidity" className="hover:text-emerald-300">Liquidity</a>
            <a href="#verticals" className="hover:text-emerald-300">Verticals</a>
            <a href="#compliance" className="hover:text-emerald-300">Compliance</a>
            <a href="#roadmap" className="hover:text-emerald-300">Roadmap</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button className="bg-slate-800 hover:bg-slate-700 text-slate-200">Log in</Button>
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950">Get Early Access</Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_50%_-20%,rgba(16,185,129,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge><Sparkles className="w-3 h-3"/> Community Investing</Badge>
              <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-slate-100">
                Invest Together. <span className="text-emerald-400">Grow Together.</span>
              </h1>
              <p className="mt-5 text-slate-300 text-lg max-w-xl">
                SeedCircle is the all-in-one platform for investing in startups and local businesses with
                equity, revenue-share, and debt — plus clear, built-in exit paths and real-time performance dashboards.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950">Request Demo</Button>
                <Button variant="outline" className="border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10">Download One-Pager <Download className="w-4 h-4 ml-2"/></Button>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-lg">
                <Stat value="<$100" label="Minimum Check"/>
                <Stat value="> 3" label="Exit Routes"/>
                <Stat value="Auto" label="KPI Dashboards"/>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="rounded-3xl p-6 bg-slate-900/60 ring-1 ring-white/5 shadow-xl">
                <div className="text-slate-300 text-sm mb-2">Projected Investors / AUM (Mock Data)</div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={kpiData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#34d399" stopOpacity={0.5}/>
                          <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.5}/>
                          <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="month" stroke="#9CA3AF"/>
                      <YAxis stroke="#9CA3AF"/>
                      <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                      <Area type="monotone" dataKey="investors" stroke="#34d399" fillOpacity={1} fill="url(#colorA)" />
                      <Area type="monotone" dataKey="aum" stroke="#2dd4bf" fillOpacity={1} fill="url(#colorB)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-6 mt-6">
                  <div>
                    <div className="text-slate-300 text-sm mb-2">Instrument Mix</div>
                    <div className="h-44">
                      <ResponsiveContainer>
                        <RePieChart>
                          <Pie data={mixData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={60} paddingAngle={4}>
                            {mixData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0" }} />
                        </RePieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center gap-2 text-slate-300">
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400"/> Equity</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400"/> Debt</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400"/> Revenue Share</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS / FEATURES */}
      <section id="features" className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Why SeedCircle" title="A full-stack investing platform" subtitle="One place for equity, debt, and revenue-share — with transparent exits and real-time performance." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Feature icon={Layers} title="Multi-Instrument Investing">
            Offer equity (SAFE/Convertible/Preferred), revenue-share notes, and debt. Match instrument to business maturity for better risk/return alignment.
          </Feature>
          <Feature icon={LineChart} title="Clear Liquidity Paths">
            Built-in secondary market, scheduled buy-backs, tender offers, and issuer exits give investors multiple, transparent ways to realize returns.
          </Feature>
          <Feature icon={BarChart3} title="Standardized KPI Dashboards">
            Automated, comparable metrics: MRR, cash runway, DSCR, cohort retention, and impact KPIs. Data pipes from POS, accounting, and banking.
          </Feature>
          <Feature icon={Users2} title="Investor Education">
            Interactive guides and simulators (risk, timelines, tax). Beginner-friendly flows reduce intimidation and improve decision quality.
          </Feature>
          <Feature icon={Building2} title="Local + Global Access">
            Power local businesses (cafés, gyms, clinics) and startups side-by-side. City bundles allow $50–$100 diversified exposure.
          </Feature>
          <Feature icon={Globe2} title="Communities & Circles">
            Group investing, co-invest clubs, creator/influencer raises, and social discovery — all within compliant, monitored spaces.
          </Feature>
        </div>
      </section>

      {/* LIQUIDITY */}
      <section id="liquidity" className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Liquidity" title="Multiple exit routes by design" subtitle="Most platforms promise the moon. We design for optionality from day one." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 mt-12">
          <LiquidityDiagram/>
          <div className="space-y-4">
            <div className="flex items-start gap-3"><ShieldCheck className="text-emerald-400 w-5 h-5 mt-1"/><p><span className="text-slate-100 font-medium">Secondary Market:</span> Controlled bulletin-board style trading with KYC/AML, transfer agent, and curated eligibility.</p></div>
            <div className="flex items-start gap-3"><ShieldCheck className="text-emerald-400 w-5 h-5 mt-1"/><p><span className="text-slate-100 font-medium">Scheduled Buy-backs:</span> Pre-defined windows where issuers repurchase investor stakes based on performance triggers.</p></div>
            <div className="flex items-start gap-3"><ShieldCheck className="text-emerald-400 w-5 h-5 mt-1"/><p><span className="text-slate-100 font-medium">Tender Offers:</span> Coordinated liquidity events allowing partial exits at set intervals.</p></div>
            <div className="flex items-start gap-3"><ShieldCheck className="text-emerald-400 w-5 h-5 mt-1"/><p><span className="text-slate-100 font-medium">Issuer Exits:</span> Standard outcomes like M&A or IPO. Clear term sheets show investor priority in each scenario.</p></div>
          </div>
        </div>
      </section>

      {/* VERTICALS */}
      <section id="verticals" className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Coverage" title="Segmented verticals for clarity" subtitle="Specialization improves curation quality and investor comprehension." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Feature icon={Rocket} title="Tech & AI">Seed to Series A software, AI agents, devtools — with diligence templates for SaaS vs. infra.</Feature>
          <Feature icon={Building2} title="Local Businesses">Restaurants, gyms, clinics, makers. Revenue-share or debt with city bundles.</Feature>
          <Feature icon={Landmark} title="Real Estate">Equity and revenue-share for small-scale developments with cashflow visibility.</Feature>
          <Feature icon={Gift} title="Creator & Events">Influencers, conferences, festivals — compliant revenue-share with perks.</Feature>
          <Feature icon={Globe2} title="Impact & Climate">Sustainability and community outcomes displayed as first-class KPIs.</Feature>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section id="compliance" className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Trust & Safety" title="Compliance as a product" subtitle="SEC/FINRA-aligned flows, investor protections, and transparent disclosures." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 grid lg:grid-cols-3 gap-6">
          <Feature icon={ShieldCheck} title="Registered Portal / BD Partners">
            Operate under Reg CF/Reg A+ with licensed intermediaries, transfer agent, escrow, and audited processes.
          </Feature>
          <Feature icon={Lock} title="KYC / AML by Default">
            Automated identity checks, sanctions screening, OFAC compliance, and investor suitability questionnaires.
          </Feature>
          <Feature icon={ReceiptText} title="Form C Automation">
            Founder wizard for compliant filings, financial uploads, and recurring reporting with reminders and validations.
          </Feature>
        </div>
      </section>

      {/* BUSINESS MODEL */}
      <section className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Revenue Model" title="Aligned incentives" subtitle="Only succeed when our founders and investors do." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <Feature icon={CircleDollarSign} title="Success Fees">3–7% on completed raises, scaled by instrument and diligence tier.</Feature>
          <Feature icon={CreditCard} title="Secondary Fees">0.5–1% per matched trade on the liquidity hub.</Feature>
          <Feature icon={Settings2} title="Pro Subscriptions">Advanced analytics, allocations, and early access for power users.</Feature>
          <Feature icon={Wallet2} title="Managed Portfolios">Micro‑VC products with standard management & carry terms.</Feature>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="Roadmap" title="From seed to scale" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <TimelineItem index={1} title="MVP (2 cities, 2 verticals)" caption="Equity + revenue‑share, founder onboarding, investor education, KPI basics."/>
            <TimelineItem index={2} title="Liquidity Beta" caption="Secondary bulletin board, first buy‑back windows, transfer agent integration."/>
            <TimelineItem index={3} title="Pro Analytics & Bundles" caption="City bundles, auto‑diversification, portfolio metrics, tax docs."/>
            <TimelineItem index={4} title="Managed Portfolios" caption="Curated micro‑funds for accredited & retail (as permitted)."/>
          </div>
          <Card className={`border-slate-800 ${palette.card} rounded-2xl`}> 
            <CardHeader>
              <CardTitle className="text-slate-100">What makes us investable</CardTitle>
              <CardDescription className="text-slate-400">Why SeedCircle can lead this market</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <div className="flex items-start gap-3"><TrendingUp className="w-5 h-5 text-emerald-400"/><p>Unserved wedge: local + SMB rev‑share with real liquidity and standardized metrics.</p></div>
              <div className="flex items-start gap-3"><BarChart3 className="w-5 h-5 text-emerald-400"/><p>Data moat: integrations to POS/banking/accounting create defensible disclosure quality.</p></div>
              <div className="flex items-start gap-3"><Navigation className="w-5 h-5 text-emerald-400"/><p>Beginner‑first UX: education, simulators, and bundles broaden TAM dramatically.</p></div>
              <div className="flex items-start gap-3"><Globe2 className="w-5 h-5 text-emerald-400"/><p>Local‑to‑global: diaspora capital for community projects and SMBs.</p></div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-white/5">
        <SectionTitle eyebrow="FAQ" title="Investor & founder basics" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-10 grid md:grid-cols-2 gap-6">
          <Feature icon={BookOpenText} title="Who can invest?">Both retail and accredited investors may participate, within regulatory limits and per‑deal eligibility.</Feature>
          <Feature icon={HandCoins} title="How do returns work?">Equity relies on exits; rev‑share/debt pay along the way; our liquidity tools enable interim options where eligible.</Feature>
          <Feature icon={PieChart} title="Minimums & diversification?">Minimums can start below $100; bundles and auto‑diversify reduce single‑issuer risk.</Feature>
          <Feature icon={Flame} title="Risks?">Private investments are risky and can be illiquid. Education modules and disclosures ensure informed choices.</Feature>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="text-slate-100 font-semibold">SeedCircle</div>
            <div className="text-slate-400 text-sm">Invest Together. Grow Together.</div>
          </div>
          <div className="text-slate-400 text-sm">© {new Date().getFullYear()} SeedCircle. All rights reserved.</div>
          <div className="flex justify-start md:justify-end gap-3">
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950">Talk to Us</Button>
            <Button variant="outline" className="border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10">Get Early Access <ArrowRight className="w-4 h-4 ml-2"/></Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
