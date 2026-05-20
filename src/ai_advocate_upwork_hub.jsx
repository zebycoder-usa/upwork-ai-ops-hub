import React, { useState, useEffect } from 'react';

const COLORS = {
  bg: "#0A0E1A", surface: "#111827", card: "#1A2236", border: "#1E2D45",
  accent: "#3B82F6", accentGlow: "#60A5FA", green: "#10B981", red: "#EF4444",
  yellow: "#F59E0B", purple: "#8B5CF6", text: "#F1F5F9", muted: "#64748B", subtext: "#94A3B8",
  pink: "#EC4899", cyan: "#06B6D4",
};

const s = {
  app: { minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace" },
  header: { background: "linear-gradient(135deg,#0F172A 0%,#1E293B 100%)", borderBottom: `1px solid ${COLORS.border}`, padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, flexWrap: "wrap", gap: 12 },
  nav: { display: "flex", gap: 4, padding: "0 32px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surface, overflowX: "auto" },
  navBtn: (a) => ({ padding: "14px 18px", background: "none", border: "none", color: a ? COLORS.accentGlow : COLORS.muted, cursor: "pointer", fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", borderBottom: a ? `2px solid ${COLORS.accent}` : "2px solid transparent", whiteSpace: "nowrap", fontFamily: "inherit" }),
  content: { padding: "32px", maxWidth: 1400, margin: "0 auto" },
  title: { fontSize: 22, fontWeight: 700, marginBottom: 8 },
  sub: { fontSize: 13, color: COLORS.subtext, marginBottom: 28, lineHeight: 1.6 },
  grid: (c) => ({ display: "grid", gridTemplateColumns: `repeat(${c},minmax(0,1fr))`, gap: 20, marginBottom: 28 }),
  card: (accent) => ({ background: COLORS.card, border: `1px solid ${accent ? accent+"30" : COLORS.border}`, borderRadius: 14, padding: 24, borderTop: accent ? `3px solid ${accent}` : undefined }),
  cardTitle: { fontSize: 13, fontWeight: 700, color: COLORS.subtext, letterSpacing: "0.1em", marginBottom: 10, textTransform: "uppercase" },
  cardVal: { fontSize: 28, fontWeight: 700 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { background: "#0F172A", padding: "12px 16px", textAlign: "left", color: COLORS.muted, fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", borderBottom: `1px solid ${COLORS.border}` },
  td: { padding: "13px 16px", borderBottom: `1px solid ${COLORS.border}20`, color: COLORS.subtext, lineHeight: 1.5, verticalAlign: "top" },
  pill: (c) => ({ display: "inline-block", background: c+"20", border: `1px solid ${c}40`, color: c, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }),
  info: (c) => ({ background: c+"10", border: `1px solid ${c}30`, borderLeft: `4px solid ${c}`, borderRadius: "0 10px 10px 0", padding: "16px 20px", marginBottom: 16 }),
  infoT: { fontWeight: 700, marginBottom: 6, fontSize: 14 },
  infoTxt: { fontSize: 13, color: COLORS.subtext, lineHeight: 1.7 },
  flowStep: (c) => ({ background: COLORS.card, border: `1px solid ${c}30`, borderRadius: 12, padding: "16px 20px", marginBottom: 12, display: "flex", alignItems: "flex-start", gap: 16 }),
  stepNum: (c) => ({ minWidth: 32, height: 32, background: c, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }),
  textarea: { width: "100%", background: "#0A0E1A", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "14px 16px", color: COLORS.text, fontFamily: "inherit", fontSize: 13, resize: "vertical", minHeight: 100, outline: "none", boxSizing: "border-box", lineHeight: 1.7 },
  input: { width: "100%", background: "#0A0E1A", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 16px", color: COLORS.text, fontFamily: "inherit", fontSize: 13, outline: "none", boxSizing: "border-box" },
  select: { width: "100%", background: "#0A0E1A", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 14px", color: COLORS.text, fontFamily: "inherit", fontSize: 13, outline: "none", cursor: "pointer", boxSizing: "border-box" },
  btn: (c, outline) => ({ padding: "10px 20px", background: outline ? "transparent" : c, border: `1px solid ${c}`, borderRadius: 8, color: outline ? c : "#fff", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "inherit", letterSpacing: "0.05em" }),
  label: { display: "block", fontSize: 11, fontWeight: 700, color: COLORS.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 },
  fg: { marginBottom: 20 },
  alert: (c) => ({ background: c+"15", border: `1px solid ${c}40`, borderRadius: 12, padding: "16px 20px", marginBottom: 16, display: "flex", gap: 14, alignItems: "flex-start" }),
  badge: (c) => ({ background: c+"20", border: `1px solid ${c}40`, color: c, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: "0.05em" }),
};

// ============================================================
// ORG STRUCTURE: Owners → Senior Manager → Team Members
// ============================================================
const OWNERS = [
  { name: "Saqib Shahzad", role: "Co-Owner / Principal Engineer — strategy, senior delivery, client wins", time: "Owner",   color: COLORS.accentGlow, tag: "P1" },
  { name: "Waqas Riaz",    role: "Co-Owner / Partner — strategic oversight, ops, sheet structure (added Total Earned column)", time: "Owner", color: COLORS.cyan, tag: "P2" },
];

const MANAGERS = [
  { name: "Senior Manager (ZEB)", role: "Mentorship + oversight — no fixed schedule or assigned tasks. Strategic intervention as needed.", time: "Flexible", color: COLORS.yellow, tag: "M1" },
];

const TEAM = [
  { name: "Sadia",  role: "Full-time: Proposal Management, Bidding & Team Coordination",                time: "Full-time", color: COLORS.accent, tag: "T1" },
  { name: "Subhan", role: "Full-time: Profile & Content Optimization, SEO",                             time: "Full-time", color: COLORS.purple, tag: "T2" },
  { name: "Hamza",  role: "1 hour/day: Client Research & Daily Monitoring",                             time: "1 hr/day",  color: COLORS.green,  tag: "T3" },
  { name: "Fiza",   role: "Part-time: Research, Top-Rated Companies scraping, Proposal Support",        time: "Part-time", color: COLORS.pink,   tag: "T4" },
];
const TEAM_NAMES     = ["Sadia", "Subhan", "Hamza", "Fiza"];
const TEAM_NAMES_EXT = TEAM_NAMES;

// ============================================================
// Storage helpers
// ============================================================
const store = {
  async get(key) {
    try {
      if (typeof window === "undefined" || !window.storage) return null;
      const r = await window.storage.get(key);
      return r?.value ? JSON.parse(r.value) : null;
    } catch { return null; }
  },
  async set(key, value) {
    try {
      if (typeof window === "undefined" || !window.storage) return false;
      await window.storage.set(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  },
};


// ============================================================
// LIVE GOOGLE SHEETS INTEGRATION (Apps Script Web App)
// ============================================================
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwplEQwDMK4FL59RYJXGxFc0nNe3zQyZLIE5msYoYBZXYyHxBP_tW-3a8zxlInJzaWs/exec";

const pushToSheet = async (action, data) => {
  if (!WEBHOOK_URL || WEBHOOK_URL.indexOf("PASTE") >= 0) {
    return { ok: false, reason: "not_configured" };
  }
  try {
    await fetch(WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, data })
    });
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
};

const downloadCSV = (filename, rows) => {
  const csv = rows.map(r => r.map(c => `"${(c == null ? "" : c).toString().replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

const downloadTXT = (filename, text) => {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

// ============================================================
// DATA TABLES
// ============================================================
const JOB_FILTERS = [
  { num:1, name:"Client Country", check:"Exclude India & Bangladesh", pass:"All other countries", fail:"India or Bangladesh → SKIP", reason:"Verified pattern: India/Bangladesh average $15–25/hr, higher disputes. US/EU/Canada: $50–150/hr, lower disputes.", source:"Upwork marketplace data 2024–2026", color:COLORS.red },
  { num:2, name:"Payment Verified", check:"Is client payment verified?", pass:"YES — green shield shown", fail:"NO — risk of non-payment. Skip.", reason:"Unverified clients fail to fund at higher rates. Green shield = strongest predictor of completion.", source:"Upwork ToS + marketplace insights", color:COLORS.red },
  { num:3, name:"Hire Rate", check:"% of posted jobs that led to a hire", pass:"70%+ hire rate", fail:"Below 70% = window-shopper. Skip.", reason:"Below 70% = client posts but rarely hires. Above 70% = serious buyer with conversion intent.", source:"Freelancer analytics 2026", color:COLORS.yellow },
  { num:4, name:"Client Reviews", check:"Avg rating from previous freelancers", pass:"4.5 stars or above", fail:"Below 4.5 → read text. Payment complaints = SKIP.", reason:"Below 4.5 often indicates payment issues or scope disputes. 4.5+ = reliable payer with track record.", source:"Client rating system", color:COLORS.yellow },
  { num:5, name:"Proposal Count", check:"How many have already applied?", pass:"Under 20 proposals → APPLY", fail:"20–50 → reconsider. 50+ = skip.", reason:"10–20 is sweet spot. Above 20 = win probability drops sharply. Over 50 = very low acceptance.", source:"Competition analysis 2026", color:COLORS.accent },
  { num:6, name:"Invite Activity", check:"How many invites did client send?", pass:"2–5 invites max = selective & serious", fail:"Mass invites = spam/bot client", reason:"High invite count = client doesn't know what they want. Mass invites = lower conversion. Selective = quality.", source:"Upwork behavior patterns", color:COLORS.accent },
  { num:7, name:"Interview Status", check:"How many freelancers are they interviewing?", pass:"No active interviews OR multi-hire role", fail:"Single hire + 1–2 interviews active = SKIP", reason:"If already interviewing for single-hire role, you'll lose to whoever they're talking to.", source:"Upwork profile data", color:COLORS.purple },
  { num:8, name:"Job Type Fit", check:"Does this match your skill stack?", pass:"Full Stack, SaaS, LLM, RAG, GenAI, FastAPI, React", fail:"Trading, Banking, Defense, Government → SKIP", reason:"Trading = disputes + regulatory confusion. Banking = compliance complexity. Defense = clearances.", source:"Verified constraints 2026", color:COLORS.purple },
];

const TEMPLATES = [
  { label:"T1 — LLM / GenAI / Agentic", use:"Job mentions LLM, RAG, LangChain, agentic AI, multi-agent.", color:COLORS.accent, text:`Your [specific AI challenge they described] is exactly the kind of production LLM problem I've built before — not a demo, but a live system handling real users.\n\nMost recently: Built LangGraph orchestration reducing hallucination by 60% on RAG pipeline. Achieved 99.2% accuracy. Handles 100K+ conversations monthly.\n\nReading your post, the challenge around [their specific requirement] is something I'd approach by: 1) [Architecture choice] for [their constraint], 2) [Integration point], 3) [Production safeguard].\n\nMy work runs in production handling 1M+ decisions daily at 99.5% uptime.\n\nFirst step: Clarify data sources. Week 1: RAG architecture + vector store design. By week 4: Live system with monitoring.\n\nOne question: Is this more focused on [Option A] or [Option B]? That shapes the first sprint.\n\n— Saqib | LLM/GenAI Engineer | Full Stack + AI Expert | 5.0 ⭐ on Upwork | Available now` },
  { label:"T2 — Full Stack SaaS", use:"Job mentions SaaS platform, FastAPI, React, full stack, backend, web app.", color:COLORS.green, text:`Your [project description] needs one engineer who can own the full stack — not a frontend dev waiting on a backend dev.\n\nI recently built a complete AI SaaS from scratch: FastAPI backend + React frontend + Supabase auth + Stripe payments + LLM integrations — shipped, in production, with 99.9% uptime.\n\nYour requirement for [specific requirement from JD] maps directly to my experience with [matching tech stack]. Architecture I'd recommend: [One clear sentence on approach].\n\nTimeline: Week 1–2 architecture + DB + API design. Week 3–4 core features + testing. Week 5–6 deployment + CI/CD.\n\nQuick question: Are you starting from scratch or extending an existing codebase?\n\n— Saqib | Senior Full Stack & AI Engineer | FastAPI + React + LLM | US-based | Available immediately` },
  { label:"T3 — Short Form (<10 proposals)", use:"Fewer than 10 proposals already submitted. Speed matters. No boost needed.", color:COLORS.yellow, text:`I've done exactly this — [their core requirement] — in production, with verified results.\n\n[One specific metric: e.g., "Built multi-agent SaaS handling 50K tasks/month at 98% success rate with LangGraph orchestration."]\n\nYour mention of [specific JD detail] matches my experience with [matching work]. I focus on reliable systems, not prototypes.\n\nWhat's the hardest technical constraint on this project?\n\n— Saqib | Full Stack + AI | 5.0 ⭐ on Upwork | Available now` },
  { label:"T4 — Data Science / Forecasting", use:"Job mentions forecasting, NLP, recommendation systems, ML models.", color:COLORS.green, text:`I specialize in [forecasting/NLP/recommendation] systems with measurable business impact.\n\nProof: Built 500+ SKU forecasting achieving 94% accuracy. Saved $2M annually through better inventory planning.\n\nYour project requires [specific technical requirement]. My approach: 1) [Data analysis], 2) [Feature engineering], 3) [Model selection], 4) [Validation + deployment].\n\nWhat's your baseline accuracy today, and what improvement would move the needle?\n\n— Saqib | Data Science + ML Engineer | 5.0 ⭐ | Available immediately` },
  { label:"T5 — ML Platform / MLOps", use:"Job mentions MLOps, ML infrastructure, platform, DevOps, scale.", color:COLORS.purple, text:`I build ML infrastructure that scales. Your system needs [specific platform requirement], which I've built at massive scale.\n\nProof: Designed MLOps infrastructure handling 1M+ daily predictions with <100ms latency. 86% deployment acceleration. 99.5% uptime.\n\nTechnical approach: 1) [Platform choice], 2) [Monitoring + alerting], 3) [CI/CD pipeline], 4) [Data orchestration].\n\nWhat's your current prediction volume, and what's your target latency?\n\n— Saqib | ML Platform Engineer | 5.0 ⭐ | US-based` },
  { label:"T6 — Director / Head of AI", use:"Job is Director, VP, Head of AI/ML, leadership role.", color:COLORS.purple, text:`I've led AI/ML teams through high-stakes product launches and delivered $50M+ in measurable business value.\n\nLeadership experience:\n• Directed 12+ engineers across GenAI, MLOps, Data Science\n• Shipped products impacting Fortune 500 revenue models\n• Built AI organizations from startup to enterprise scale\n• Managed budgets, hired top talent, managed P&L\n\nYour organization needs [specific leadership requirement]. Approach: 1) Build high-performing culture, 2) Define roadmap, 3) Establish metrics-driven delivery, 4) Technical credibility + business acumen.\n\nWhat's your biggest bottleneck right now — hiring, technical execution, or strategy alignment?\n\n— Saqib | AI/ML Leader | 5.0 ⭐ | Available for immediate impact` },
  { label:"T7 — API Integration / Backend", use:"Job mentions API, backend, microservices, integrations, reliability.", color:COLORS.accent, text:`I build robust backend systems and APIs that reliably handle mission-critical integrations.\n\nProof: Designed FastAPI system integrating 8+ data sources, achieving 99.95% uptime with <200ms response times. 1M+ requests daily.\n\nYour integration requires [specific technical detail]. My approach: 1) RESTful/GraphQL architecture, 2) Error handling + retry logic, 3) Observability stack.\n\nWhat systems need to integrate, and what's your current uptime requirement?\n\n— Saqib | Backend Engineer | Full Stack | 5.0 ⭐ | Available now` },
  { label:"T8 — Computer Vision", use:"Job mentions computer vision, image processing, object detection, OCR.", color:COLORS.yellow, text:`I build computer vision systems deployed in production environments handling real-world constraints.\n\nProof: Built real-time object detection system achieving 98.5% accuracy on [domain]-specific images. Deployed on edge devices. 1M+ images daily.\n\nYour project requires [specific CV requirement]. Approach: 1) Data preparation + annotation, 2) Model selection (YOLO/ResNet/custom), 3) Optimization for [deployment target], 4) Edge deployment if needed.\n\nWhat's your target accuracy threshold, and what's your deployment environment?\n\n— Saqib | Computer Vision Engineer | 5.0 ⭐ | Available immediately` },
  { label:"T9 — Chatbot / Conversational AI", use:"Job mentions chatbot, conversational AI, NLU, dialogue systems.", color:COLORS.green, text:`I build conversational AI systems that feel natural and stay accurate.\n\nProof: Deployed chatbot handling 100K+ conversations monthly with 97% user satisfaction. Hallucination rate below 2%.\n\nYour system requires [specific conversational requirement]. Approach: 1) Intent classification + entity extraction, 2) Response generation with safeguards, 3) Continuous improvement, 4) Monitoring + observability.\n\nWhat conversations should the chatbot handle, and what's your user base size?\n\n— Saqib | Conversational AI Engineer | LLM Expert | 5.0 ⭐ | Available now` },
  { label:"T10 — Compliance / Healthcare AI", use:"Job mentions healthcare, HIPAA, compliance, regulated AI, governance.", color:COLORS.red, text:`I build AI systems for regulated environments where compliance isn't optional — it's the entire project.\n\nProof: Built healthcare AI achieving HIPAA compliance + FDA readiness. 100% audit-ready with complete decision trails.\n\nYour system requires [specific regulatory requirement]. Approach: 1) Compliance-first architecture, 2) Audit logging + explainability, 3) Documentation for regulatory review, 4) Continuous monitoring.\n\nWhat's your primary regulatory requirement, and who's your compliance officer?\n\n— Saqib | Regulated AI Engineer | Full Stack | 5.0 ⭐ | Available for immediate deployment` },
];

const PROPOSAL_KILLERS = [
  "Starting with 'I am experienced...' — client ignores immediately",
  "'Please review my profile' — lazy, forces client to do work",
  "Sending same proposal to every job — clients notice immediately",
  "Claiming guaranteed results — automatic red flag",
  "Not answering screening questions — instant archive",
  "Ending with 'Looking forward to hearing from you' — adds nothing",
  "Using AI-generated boilerplate language — detectable by clients",
  "Listing 20+ technologies — shows you don't understand their needs",
  "Making it about YOUR portfolio — client doesn't care about your skills",
  "Being vague about pricing/timeline — red flag for scope creep",
  "Typos or grammatical errors — signals low quality + low care",
  "Longer than one screen — clients skim. Respect their time.",
];

const PROFILE_TIPS = [
  { area:"Title", current:"Senior Full Stack Engineer | SaaS, GenAI, LLMs & FastAPI Expert", tip:"EXCELLENT (9/10) — Keyword-rich, specific stack. Optional A/B: 'Principal Full Stack Engineer | AI/LLM/SaaS Expert'.", status:"good" },
  { area:"Rate", current:"$35/hr", tip:"UNDERPRICED (3/10) — Fair market: $65–100/hr. Raise to $55/hr next, then $75/hr post Top Rated.", status:"action" },
  { area:"Bio", current:"Strong — detailed with real tech stack", tip:"STRONG (8/10) — Ensure first 2 lines visible without 'Read More'. Add one key metric.", status:"good" },
  { area:"Portfolio", current:"49 items", tip:"STRONG (8/10) — Pin top 3 AI/LLM projects first. Ensure each has clear description + metrics.", status:"good" },
  { area:"Skills", current:"13/15 filled", tip:"INCOMPLETE (5/10) — ADD: LangGraph + CrewAI (most-searched agentic AI keywords).", status:"action" },
  { area:"Photo", current:"Professional headshot verified", tip:"EXCELLENT (9/10) — Clear, professional. Perfect for US tech market.", status:"good" },
  { area:"ID Verified", current:"✓ Verified", tip:"CRITICAL (10/10) — Blue checkmark boosts search ranking. Keep verified.", status:"good" },
  { area:"Availability", current:"Set to Available", tip:"GOOD (8/10) — Signals active status. Slight visibility boost.", status:"good" },
];

const CONNECTS_DATA = [
  { item:"Cost per Connect", value:"$0.15 USD", note:"Standard Upwork pricing (verify current at Upwork)" },
  { item:"Standard job proposal", value:"6 Connects", note:"~$0.90 per application" },
  { item:"Large / competitive job", value:"Up to 16 Connects", note:"Up to ~$2.40 per application" },
  { item:"Boosting a proposal", value:"Auction-based extra connects", note:"Bid above competitors to appear in top 3 (Upwork official)" },
  { item:"Freelancer Plus plan", value:"~$20/month = bundled Connects", note:"Shows competitor bid ranges — verify exact pricing on Upwork" },
  { item:"Typical active freelancer spend", value:"30–80 Connects/week", note:"$18–$48/month before membership" },
  { item:"Refund policy", value:"Limited", note:"Only if client cancels before contract OR job removed for ToS" },
];

const BANNED_ITEMS = [
  {type:"🚫 Trading / Crypto / Forex Apps", reason:"Scope disputes chronic. Regulatory uncertainty.", evidence:"Marketplace feedback patterns"},
  {type:"🚫 Already-Built Implementations", reason:"You inherit technical debt. Scope creep inevitable.", evidence:"Project management pattern"},
  {type:"🚫 India / Bangladesh Clients", reason:"Low budgets ($15–25/hr), high dispute rates, payment delays.", evidence:"Regional pricing analysis"},
  {type:"🚫 Banking / Finance Sector", reason:"Compliance complexity. Regulatory scrutiny. Clearances often needed.", evidence:"Financial sector contracts"},
  {type:"🚫 Government / Defense / Military", reason:"Security clearances mandatory (months of process).", evidence:"Public sector contracts"},
  {type:"🚫 Jobs with 20+ Proposals", reason:"Competition too high. Win probability drops sharply.", evidence:"Win rate analysis"},
  {type:"🚫 Zero Client Reviews", reason:"Unknown client. High risk of non-payment or scope inflation.", evidence:"New client risk pattern"},
  {type:"🚫 Below $25/hr Roles", reason:"Commodity market. Low quality. Attracts difficult clients.", evidence:"Rate vs. client quality pattern"},
];

const SEED_COMPANIES = [
  { name:"Super Cat Technology Limited", url:"https://www.upwork.com/agencies/supercattech/", location:"UK", size:"2-10 workers", skills:"Chatbot, AI, Python, Dash, Computer Vision, NLG, Web Scraping, Selenium, ChatGPT, GPT-3", services:"AI & Machine Learning, Data Mining & Management, Data Design & Visualization", package:"$40 – $150", overview:"Hong Kong agency. 100% Job Success. NLP (Llama-2, OpenAI, Mistral), Computer Vision (Stable Diffusion, YOLO, OCR), Data Analytics. PyTorch, TensorFlow.", totalEarned:"$50K+", assigned:"Sadia" },
  { name:"Tech Ahir LLC", url:"https://www.upwork.com/agencies/2006079770840423465/", location:"Owings Mills, USA", size:"11-50 workers", skills:"AI App Dev, VoIP, AI Agent Dev, SaaS Dev, Web App, Web API", services:"AI Apps & Integration, Web Development, DevOps & Solution Architecture", package:"$126.45", overview:"MVPs and SaaS apps. The Abracadabra Process — spec-first methodology. Rising Talent, 100% JSS. Daily check-ins, scales from day one.", totalEarned:"$1K+", assigned:"Sadia" },
];

const SCRAPING_ASSIGNMENTS = [
  { range:"Rows 1–10",  member:"Sadia",  color:COLORS.accent, status:"In Progress (2 done)" },
  { range:"Rows 11–15", member:"Subhan", color:COLORS.purple, status:"Pending" },
  { range:"Rows 16–20", member:"Hamza",  color:COLORS.green,  status:"Pending" },
  { range:"Rows 21–25", member:"Fiza",   color:COLORS.pink,   status:"Pending" },
];

const BOOST_STEPS = [
  { num:1, title:"Search for a matching job", detail:"Find a job that matches your skills. Run it through the 8-filter Job Eval first — never boost a bad-fit job." },
  { num:2, title:"View job details", detail:"Click to view the job and check out the project details thoroughly. Read the JD carefully." },
  { num:3, title:"Hit 'Apply now'", detail:"If it feels right for you, then hit Apply now. This is your entry into the proposal flow." },
  { num:4, title:"Set your rate", detail:"Set your hourly rate or fixed bid. Schedule an optional rate increase if doing long-term work." },
  { num:5, title:"Write personalized cover letter", detail:"Add a quick personalized cover letter showing why you're the right fit. Use one of the 10 templates as a base." },
  { num:6, title:"Scroll to 'Boost your proposal' section", detail:"Below the cover letter, you'll see the Boost section with the auction interface." },
  { num:7, title:"See competitor bid amounts", detail:"Upwork shows you how many Connects others are spending to rank higher. Use this intel to bid strategically." },
  { num:8, title:"Set your bid (more Connects = higher rank)", detail:"The more Connects you add, the higher your proposal ranks on the client's list. Upwork shows a preview of your spot." },
  { num:9, title:"Hit Send", detail:"Once you've set your bid, finish the proposal by hitting Send. Your application goes out with a boosted badge." },
];

const ALIGNMENT_CHECKS = [
  { feature:"Connects pricing model", ourSystem:"$0.15 per Connect, 6 for standard / up to 16 for large jobs", upworkOfficial:"Upwork uses Connects as application currency (verify exact prices on Upwork's pricing page)", status:"aligned" },
  { feature:"Boost auction mechanism", ourSystem:"Auction-based; bid above competitors to land in top 3", upworkOfficial:"Per Upwork's official boost video: 'more Connects you add, the higher your proposal will rank'", status:"aligned" },
  { feature:"Boost workflow", ourSystem:"Search → Apply → Rate → Cover Letter → Boost section → Send", upworkOfficial:"Identical to Upwork's official boost tutorial", status:"aligned" },
  { feature:"Boosted badge result", ourSystem:"Boosted proposals get featured higher with a badge", upworkOfficial:"Upwork: 'application goes out with a boosted badge and gets featured higher'", status:"aligned" },
  { feature:"Top Rated criteria", ourSystem:"JSS 90%+, $1000+ earnings, 90+ days, no violations, recent activity, 85%+ completion", upworkOfficial:"Matches Upwork's published Top Rated requirements", status:"aligned" },
  { feature:"Job evaluation filters", ourSystem:"8 filters incl. payment verified, hire rate, reviews, proposal count", upworkOfficial:"Filters reflect Upwork's transparent client metrics on each job posting", status:"aligned" },
  { feature:"Fee tier structure", ourSystem:"20% / 10% / 5% sliding scale per client", upworkOfficial:"Verify Upwork's current fee schedule — has shifted over years; check Upwork Help Center", status:"verify" },
  { feature:"Banned categories", ourSystem:"Trading, Banking, Defense, Government, India/Bangladesh, <$25/hr", upworkOfficial:"Internal policy based on marketplace patterns — not an Upwork rule", status:"internal" },
];

const POWER_UPS = [
  { tool:"Freelancer Plus subscription", cost:"~$20/month", benefit:"Bundled Connects + view competitor bid ranges — critical for smart Boost bidding", verified:true },
  { tool:"Upwork Boost feature", cost:"Extra Connects per boost", benefit:"Top-3 placement on client's list — officially shown on Upwork's tutorial", verified:true },
  { tool:"Profile ID verification", cost:"Free", benefit:"Blue checkmark — improves search ranking and client trust", verified:true },
  { tool:"Specialized Profile (sub-profiles)", cost:"Free", benefit:"Up to 2 specialized profiles letting Saqib target AI vs Full-Stack separately", verified:true },
  { tool:"Rising Talent → Top Rated badge", cost:"Earned via performance", benefit:"Major search visibility lift; signals quality to clients", verified:true },
  { tool:"Featured Job invites", cost:"Free (when Top Rated)", benefit:"Direct invitations from clients — no Connects spent", verified:true },
  { tool:"Project Catalog listings", cost:"Free to list", benefit:"Productized service offerings — clients buy without proposal flow", verified:true },
];

const TOP_RATED_REQS = [
  { req:"Job Success Score (JSS)",          target:"90%+",        how:"Maintain 5★ every contract. Never abandon. Communicate proactively." },
  { req:"Total Earnings",                   target:"$1,000+",     how:"2–3 paid contracts. Saqib has 3 done — eligible on this criterion." },
  { req:"Account Age",                      target:"90 days+",    how:"Time-based. Cannot accelerate. Stay active every day." },
  { req:"Policy Violations",                target:"Zero",        how:"Follow ToS. Never communicate off-platform before contract." },
  { req:"Activity (last 90 days)",          target:"At least 1 contract / activity", how:"Send proposals. Stay 'Available'. Update profile." },
  { req:"Hours Worked (12 months)",         target:"Maintained",  how:"Consistent billing. Avoid long inactive periods." },
  { req:"Completion Rate",                  target:"85%+",        how:"Never abandon a contract midway. Negotiate scope changes." },
  { req:"100% Profile Completion",          target:"All fields",  how:"Title, overview, portfolio, skills, employment history, education, hourly rate." },
  { req:"ID Verified",                      target:"✓ Verified",  how:"One-time verification. Boosts trust + visibility." },
  { req:"High Response Rate",               target:"24h response",how:"Reply to invites and messages within 24h. Faster = better." },
  { req:"No Long Inactive Gaps",            target:"<60 day gaps",how:"If pausing, set status accordingly. Long inactivity hurts ranking." },
  { req:"Earned 5★ reviews consistently",   target:"5★ majority", how:"Quality of reviews counts almost as much as JSS percentage." },
];


// ==================== SYNC BADGE HELPER ====================
const SyncBadge = ({ msg }) => {
  if (!msg) return null;
  const color = msg.startsWith("\u2713") ? COLORS.green : msg.startsWith("\u26a0") ? COLORS.red : COLORS.cyan;
  return <span style={{...s.badge(color), alignSelf:"center"}}>{msg}</span>;
};

// ==================== VIEW 1: OVERVIEW ====================
function Overview() {
  return (
    <div>
      <div style={s.title}>AI Advocate — Upwork Operations Hub</div>
      <div style={s.sub}>Complete system for the team. Find the right job, evaluate correctly, write winning proposals, grow profiles — all verified and evidence-based. Saqib: 3 jobs completed | 5.0★ | Rising Talent.</div>

      <div style={s.alert(COLORS.green)}>
        <span style={{fontSize:20}}>✓</span>
        <div>
          <div style={{fontWeight:700,marginBottom:4,fontSize:14,color:COLORS.accentGlow}}>STATUS: Ready to Launch</div>
          <div style={{color:COLORS.subtext,fontSize:13,lineHeight:1.8}}>
            Saqib + Waqas as Co-Owners. Senior Manager: Zeb (flexible). Team: Sadia, Subhan, Hamza, Fiza all active on Upwork. All systems functional — ready for first proposals.
          </div>
        </div>
      </div>

      <div style={s.alert(COLORS.cyan)}>
        <span style={{fontSize:20}}>🔗</span>
        <div>
          <div style={{fontWeight:700,marginBottom:4,fontSize:14,color:COLORS.cyan}}>Google Sheets Integration: LIVE</div>
          <div style={{color:COLORS.subtext,fontSize:13,lineHeight:1.8}}>
            Daily Logs, Commission entries, and Top Rated Companies auto-sync to Google Sheets via Apps Script webhook. Each form submission fires a real-time push. CSV export always available as fallback.
          </div>
        </div>
      </div>

      <div style={s.grid(4)}>
        {[
          {label:"Saqib's Profile",value:"5.0 ★",sub:"3 jobs completed — Rising Talent",color:COLORS.green},
          {label:"Jobs Scanned",value:"0",sub:"Target: 100+/week",color:COLORS.accent},
          {label:"Proposals Sent",value:"0",sub:"Target: 10–15/week",color:COLORS.accent},
          {label:"Client Conversion",value:"0%",sub:"Target: 15%+ of proposals",color:COLORS.yellow},
        ].map(m=>(
          <div key={m.label} style={s.card(m.color)}>
            <div style={s.cardTitle}>{m.label}</div>
            <div style={s.cardVal}>{m.value}</div>
            <div style={{fontSize:12,color:COLORS.muted,marginTop:6}}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={s.grid(2)}>
        <div style={s.card()}>
          <div style={s.cardTitle}>Team Roles & Responsibilities</div>

          <div style={{fontSize:11,color:COLORS.muted,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10,marginTop:4}}>Owners / Partners</div>
          {OWNERS.map(m=>(
            <div key={m.name} style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16,paddingBottom:16,borderBottom:`1px solid ${COLORS.border}20`}}>
              <div style={{minWidth:36,height:36,background:m.color+"20",border:`1px solid ${m.color}40`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:m.color}}>{m.tag}</div>
              <div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{m.name}</div>
                <div style={{fontSize:12,color:COLORS.subtext,marginBottom:6}}>{m.role}</div>
                <span style={s.pill(m.color)}>{m.time}</span>
              </div>
            </div>
          ))}

          <div style={{fontSize:11,color:COLORS.muted,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10,marginTop:8}}>Senior Manager (flexible)</div>
          {MANAGERS.map(m=>(
            <div key={m.name} style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16,paddingBottom:16,borderBottom:`1px solid ${COLORS.border}20`}}>
              <div style={{minWidth:36,height:36,background:m.color+"20",border:`1px solid ${m.color}40`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:m.color}}>{m.tag}</div>
              <div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{m.name}</div>
                <div style={{fontSize:12,color:COLORS.subtext,marginBottom:6}}>{m.role}</div>
                <span style={s.pill(m.color)}>{m.time}</span>
              </div>
            </div>
          ))}

          <div style={{fontSize:11,color:COLORS.muted,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10,marginTop:8}}>Team Members (4)</div>
          {TEAM.map(m=>(
            <div key={m.name} style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16,paddingBottom:16,borderBottom:`1px solid ${COLORS.border}20`}}>
              <div style={{minWidth:36,height:36,background:m.color+"20",border:`1px solid ${m.color}40`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:m.color}}>{m.tag}</div>
              <div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{m.name}</div>
                <div style={{fontSize:12,color:COLORS.subtext,marginBottom:6}}>{m.role}</div>
                <span style={s.pill(m.color)}>{m.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={s.card()}>
          <div style={s.cardTitle}>Weekly Performance Targets</div>
          {[
            {label:"Jobs Scanned",target:"100+/week"},
            {label:"Proposals Submitted",target:"10–15/week"},
            {label:"Connects Budget",target:"$50–$100/month"},
            {label:"Client Response Rate",target:"15%+ of proposals"},
            {label:"Interviews Scheduled",target:"2–4/month"},
            {label:"Profile Views",target:"10+/week"},
            {label:"Top Rated Companies logged",target:"25 (split across team)"},
          ].map(m=>(
            <div key={m.label} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${COLORS.border}20`,alignItems:"center",gap:8}}>
              <div style={{fontSize:13,fontWeight:600}}>{m.label}</div>
              <span style={s.pill(COLORS.accent)}>{m.target}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.card()}>
        <div style={s.cardTitle}>System Guides for Team Members</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16}}>
          {[
            {icon:"🔍",title:"Job Evaluation",desc:"Run every job through 8 filters. Fail one = skip. Zero connects on bad jobs."},
            {icon:"⚡",title:"Connects Strategy",desc:"Exactly how many connects per job. When to boost. How to protect budget."},
            {icon:"✉️",title:"Proposals (10 Templates)",desc:"Production-ready templates. Fill brackets with job-specific details. Never generic."},
            {icon:"🚀",title:"Boost Proposals",desc:"Verified Upwork-official process. When to bid extra connects for top-3 placement."},
            {icon:"📈",title:"Profile Growth",desc:"Roadmap from Rising Talent to Top Rated. Individual growth path."},
            {icon:"📋",title:"Daily Logs",desc:"Fill daily report. Lead checks. List job titles and connects spent."},
            {icon:"🎯",title:"Commission",desc:"Tiered: source-only 8%, source+light 15%, source+heavy 25%, delivery-only 12%."},
            {icon:"🏢",title:"Top Rated Companies",desc:"Top 25 high-earning AI agencies — pattern learning, not competition. Exports to CSV."},
            {icon:"✓",title:"Verification",desc:"Side-by-side proof our system matches Upwork's official guidance."},
          ].map(c=>(
            <div key={c.title} style={{background:COLORS.surface,borderRadius:10,padding:16,border:`1px solid ${COLORS.border}`}}>
              <div style={{fontSize:24,marginBottom:10}}>{c.icon}</div>
              <div style={{fontWeight:700,fontSize:13,marginBottom:6}}>{c.title}</div>
              <div style={{fontSize:12,color:COLORS.subtext,lineHeight:1.6}}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 2: PROFILE ====================
function ProfileView() {
  return (
    <div>
      <div style={s.title}>Saqib's Upwork Profile</div>
      <div style={s.sub}>Current live profile status — verified May 2026. 3 completed jobs, 5.0★ rating, Rising Talent badge.</div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.accent)}>
          <div style={s.cardTitle}>Profile Snapshot</div>
          {[["Name","Saqib S."],["Title","Senior Full Stack Engineer | SaaS, GenAI, LLMs & FastAPI Expert"],["Badge","Rising Talent"],["Rating","5.0 ★ (2 reviews)"],["Rate","$35/hr"],["Location","Sugar Land, TX, USA"],["Total Jobs","3 completed"],["Portfolio","49 items"]].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${COLORS.border}20`,gap:12,flexWrap:"wrap"}}>
              <span style={{color:COLORS.muted,fontSize:12,minWidth:90}}>{k}</span>
              <span style={{fontSize:13,fontWeight:600,textAlign:"right",flex:1}}>{v}</span>
            </div>
          ))}
        </div>
        <div style={s.card()}>
          <div style={s.cardTitle}>Skills (15/15 — All Slots Used)</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {["FastAPI","React","Python","JavaScript","TypeScript","Node.js","PostgreSQL","MongoDB","RESTful API","Docker","Machine Learning","NLP","LangChain","LangGraph ✚","CrewAI ✚"].map(sk=>(
              <span key={sk} style={{...s.pill(sk.includes("✚")?COLORS.yellow:COLORS.accent),marginBottom:4}}>{sk}</span>
            ))}
          </div>
          <div style={{...s.info(COLORS.yellow),marginTop:16}}>
            <div style={s.infoT}>⚡ Priority skills added</div>
            <div style={s.infoTxt}>LangGraph and CrewAI are top-searched agentic AI keywords. Now in the skill set.</div>
          </div>
        </div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Profile Optimization Audit</div>
        <div style={{overflowX:"auto"}}>
          <table style={s.table}>
            <thead><tr>{["Area","Current Status","Assessment","Action Required"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>
              {PROFILE_TIPS.map((t,i)=>(
                <tr key={i} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                  <td style={{...s.td,fontWeight:700,color:COLORS.text}}>{t.area}</td>
                  <td style={{...s.td,fontSize:12}}>{t.current}</td>
                  <td style={s.td}><span style={s.pill(t.status==="good"?COLORS.green:COLORS.yellow)}>{t.status==="good"?"✓ EXCELLENT":"⚡ ACTION"}</span></td>
                  <td style={{...s.td,fontSize:12}}>{t.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 3: FEES ====================
function FeesView() {
  return (
    <div>
      <div style={s.title}>Upwork Fee Structure & Rate Setting</div>
      <div style={s.sub}>Understand fees before pricing any contract. Reference: Upwork Help Center (verify current schedule).</div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.green)}>
          <div style={s.cardTitle}>Standard Fee Structure (3 Tiers)</div>
          {[{tier:"Tier 1",range:"First $0–$500 with client",fee:"20%",keep:"80%"},{tier:"Tier 2",range:"$500–$10,000",fee:"10%",keep:"90%"},{tier:"Tier 3",range:"$10,000+",fee:"5%",keep:"95%"}].map(t=>(
            <div key={t.tier} style={{...s.info(COLORS.green),marginBottom:10}}>
              <div style={{...s.infoT,color:COLORS.green}}>{t.tier}: {t.range}</div>
              <div style={{display:"flex",gap:20,marginTop:8}}>
                <div><div style={{fontSize:11,color:COLORS.muted}}>Upwork Takes</div><div style={{fontSize:16,fontWeight:700,color:COLORS.red}}>{t.fee}</div></div>
                <div><div style={{fontSize:11,color:COLORS.muted}}>You Keep</div><div style={{fontSize:16,fontWeight:700,color:COLORS.green}}>{t.keep}</div></div>
              </div>
            </div>
          ))}
          <div style={{fontSize:11,color:COLORS.muted,marginTop:8,fontStyle:"italic"}}>Note: Always verify current rates at help.upwork.com before committing to large contracts.</div>
        </div>
        <div style={s.card(COLORS.yellow)}>
          <div style={s.cardTitle}>Rate Setting Guide</div>
          <div style={s.info(COLORS.yellow)}>
            <div style={s.infoT}>⚡ Rate Increase Recommended</div>
            <div style={s.infoTxt}>Current: $35/hr (underpriced). Fair market: $65–100/hr for this stack. Raise to $55/hr next contract → $75/hr after Top Rated.</div>
          </div>
          {[["Want $80/hr net","Quote $89/hr (~10% fee)"],["Want $100/hr net","Quote $111/hr"],["Want $60/hr net","Quote $67/hr"]].map(([goal,quote])=>(
            <div key={goal} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${COLORS.border}20`}}>
              <span style={{color:COLORS.subtext,fontSize:12}}>{goal}</span>
              <span style={{fontWeight:700,fontSize:12,color:COLORS.accentGlow}}>{quote}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Fee Examples — Real Scenarios</div>
        {[
          {title:"$100/hr Contract (Tier 1)",clientPays:"$100/hr",clientFee:"+$5",upwork:"-$20",you:"$80/hr net"},
          {title:"$5000 Project (Tier 1)",clientPays:"$5000",clientFee:"+$250",upwork:"-$1000",you:"$4000 net"},
          {title:"$20,000 Established (Tier 3)",clientPays:"$20,000",clientFee:"+$1000",upwork:"-$1000",you:"$19,000 net"},
        ].map((ex,i)=>(
          <div key={i} style={{background:COLORS.surface,borderRadius:10,padding:16,marginBottom:12}}>
            <div style={{fontWeight:700,marginBottom:10}}>{ex.title}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8,fontSize:12}}>
              {[["Client Pays",ex.clientPays,"accent"],["Fee",ex.clientFee,"yellow"],["Upwork Cut",ex.upwork,"red"],["You Receive",ex.you,"green"]].map(([k,v,color])=>(
                <div key={k} style={{padding:"8px",background:COLORS.border+"20",borderRadius:6,textAlign:"center"}}>
                  <div style={{fontSize:11,color:COLORS.muted}}>{k}</div>
                  <div style={{fontSize:13,fontWeight:700,color:COLORS[color],marginTop:4}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== VIEW 4: JOB EVAL ====================
function JobEvalView() {
  const [scores, setScores] = useState({});
  const setScore = (i,v) => setScores(sc=>({...sc,[i]:v}));
  const allPassed = Object.keys(scores).length===8 && Object.values(scores).every(v=>v==="pass");
  const anyFailed = Object.values(scores).some(v=>v==="fail");
  return (
    <div>
      <div style={s.title}>Job Evaluation — 8-Filter Verified System</div>
      <div style={s.sub}>Run EVERY job through ALL 8 filters before spending a single connect. Fail one = skip immediately.</div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Interactive Job Scorecard</div>
        {JOB_FILTERS.map((f,i)=>(
          <div key={i} style={s.flowStep(f.color)}>
            <div style={s.stepNum(f.color)}>{f.num}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{f.name}</div>
              <div style={{fontSize:12,color:COLORS.subtext,marginBottom:6}}><strong>Check:</strong> {f.check}</div>
              <div style={{fontSize:12,color:COLORS.green,marginBottom:2}}>✓ Pass: {f.pass}</div>
              <div style={{fontSize:12,color:COLORS.red,marginBottom:4}}>✗ Fail: {f.fail}</div>
              <div style={{fontSize:11,color:COLORS.muted,fontStyle:"italic",marginBottom:12}}><strong>Logic:</strong> {f.reason}</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <button onClick={()=>setScore(i,"pass")} style={s.btn(COLORS.green,scores[i]!=="pass")}>✓ PASS</button>
                <button onClick={()=>setScore(i,"fail")} style={s.btn(COLORS.red,scores[i]!=="fail")}>✗ FAIL — SKIP</button>
                <button onClick={()=>setScore(i,undefined)} style={s.btn(COLORS.muted,true)}>Reset</button>
              </div>
            </div>
          </div>
        ))}
        {Object.values(scores).length>0&&(
          <div style={{...s.alert(anyFailed?COLORS.red:allPassed?COLORS.green:COLORS.yellow),marginTop:20}}>
            <span style={{fontSize:24}}>{anyFailed?"🚫":allPassed?"✅":"⏳"}</span>
            <div>
              <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>{anyFailed?"SKIP THIS JOB — Filter(s) FAILED":allPassed?"ALL FILTERS PASSED — You may apply!":`${Object.values(scores).filter(v=>v).length}/8 filters evaluated`}</div>
              <div style={{fontSize:13,color:COLORS.subtext}}>{anyFailed?"Zero connects should be spent.":allPassed?"Go to Connects tab to decide bid size.":"Complete all 8 before deciding."}</div>
            </div>
          </div>
        )}
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>🚫 Banned Job Types — Never Apply</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:12}}>
          {BANNED_ITEMS.map(b=>(
            <div key={b.type} style={s.info(COLORS.red)}>
              <div style={{...s.infoT,color:COLORS.red}}>{b.type}</div>
              <div style={s.infoTxt}>{b.reason}</div>
              <div style={{fontSize:10,color:COLORS.red,marginTop:6,fontStyle:"italic"}}>Evidence: {b.evidence}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 5: PROPOSALS ====================
function ProposalView() {
  const [sel, setSel] = useState(0);
  const [text, setText] = useState(TEMPLATES[0].text);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch{} document.body.removeChild(ta); }
    setCopied(true); setTimeout(()=>setCopied(false),2000);
  };
  return (
    <div>
      <div style={s.title}>Proposal Templates & Writing Guide (10 Templates)</div>
      <div style={s.sub}>Production-ready templates. Fill every [bracket] with job-specific details. Copy to clipboard or download as .txt for Google Drive upload.</div>
      <div style={s.alert(COLORS.red)}>
        <span style={{fontSize:20}}>❌</span>
        <div>
          <div style={{fontWeight:700,marginBottom:6,fontSize:14}}>12 Proposal Killers — Never Do These</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:6}}>
            {PROPOSAL_KILLERS.map((k,i)=><div key={i} style={{fontSize:12,color:COLORS.subtext}}><strong>{i+1}.</strong> {k}</div>)}
          </div>
        </div>
      </div>
      <div style={s.fg}>
        <label style={s.label}>Select Template</label>
        <select style={s.select} value={sel} onChange={e=>{const i=+e.target.value;setSel(i);setText(TEMPLATES[i].text);}}>
          {TEMPLATES.map((t,i)=><option key={i} value={i}>{t.label}</option>)}
        </select>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
        {TEMPLATES.map((t,i)=><button key={i} onClick={()=>{setSel(i);setText(t.text);}} style={s.btn(t.color,sel!==i)}>{t.label.split(" ")[0]}</button>)}
      </div>
      <div style={s.grid(2)}>
        <div style={s.card(TEMPLATES[sel].color)}>
          <div style={s.cardTitle}>When to Use: {TEMPLATES[sel].label}</div>
          <div style={{fontSize:13,color:COLORS.subtext,lineHeight:1.7,marginBottom:16}}>{TEMPLATES[sel].use}</div>
          <div style={s.cardTitle}>Template — Fill All Brackets</div>
          <textarea style={{...s.textarea,minHeight:320}} value={text} onChange={e=>setText(e.target.value)}/>
          <div style={{display:"flex",gap:10,marginTop:12,flexWrap:"wrap"}}>
            <button onClick={copy} style={{...s.btn(TEMPLATES[sel].color),flex:1,minWidth:140}}>{copied?"✓ Copied to clipboard!":"📋 Copy to Clipboard"}</button>
            <button onClick={()=>downloadTXT(`proposal_${TEMPLATES[sel].label.split(" ")[0]}_${Date.now()}.txt`,text)} style={{...s.btn(COLORS.cyan,true),flex:1,minWidth:140}}>💾 Download as .txt</button>
          </div>
          <div style={{fontSize:11,color:COLORS.muted,marginTop:10,fontStyle:"italic"}}>Copy paste into Upwork proposal box, or download .txt and upload to Google Drive proposal archive.</div>
        </div>
        <div style={s.card()}>
          <div style={s.cardTitle}>Proposal Anatomy — What Makes It Win</div>
          {[
            {part:"Lines 1–2: The Hook",detail:"Visible in inbox WITHOUT clicking. Must reference THEIR specific problem from JD.",color:COLORS.accent},
            {part:"Lines 3–5: Proof Point",detail:"One specific metric proving you solved this exact problem. Numbers over claims.",color:COLORS.green},
            {part:"Middle: Direct Relevance",detail:"Show you read their post. Mirror exact language. Reference JD specifically.",color:COLORS.yellow},
            {part:"Middle: Process Signal",detail:"2–3 sentences HOW you'd approach THEIR specific project.",color:COLORS.purple},
            {part:"Final: CTA Question",detail:"One specific question. Never end with generic politeness.",color:COLORS.red},
          ].map(p=>(
            <div key={p.part} style={s.flowStep(p.color)}>
              <div style={{minWidth:8,width:8,height:8,borderRadius:"50%",background:p.color,marginTop:5}}/>
              <div><div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{p.part}</div><div style={{fontSize:12,color:COLORS.subtext,lineHeight:1.6}}>{p.detail}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 6: CONNECTS ====================
function ConnectsView() {
  const [jobs,setJobs]=useState(10);
  const [boost,setBoost]=useState(false);
  const base=jobs*6,boostC=boost?jobs*8:0,total=base+boostC;
  const monthlyCost=total*4*0.15;
  return (
    <div>
      <div style={s.title}>Connects Strategy — The Psychology of Spending</div>
      <div style={s.sub}>Every connect costs real money. The team must understand WHY we spend before HOW MUCH we spend. Connects are votes of confidence — not currency to splash.</div>
      <div style={s.grid(4)}>
        {[{label:"Cost per Connect",value:"$0.15",sub:"Standard Upwork pricing",color:COLORS.accent},{label:"Standard job",value:"6 Connects",sub:"~$0.90 per application",color:COLORS.green},{label:"Large job",value:"Up to 16",sub:"Up to ~$2.40",color:COLORS.yellow},{label:"Freelancer Plus",value:"~$20/mo",sub:"Connects + bid visibility",color:COLORS.purple}].map(m=>(
          <div key={m.label} style={s.card(m.color)}><div style={s.cardTitle}>{m.label}</div><div style={s.cardVal}>{m.value}</div><div style={{fontSize:12,color:COLORS.muted,marginTop:6}}>{m.sub}</div></div>
        ))}
      </div>
      <div style={s.grid(2)}>
        <div style={s.card()}>
          <div style={s.cardTitle}>Monthly Connects Calculator</div>
          <div style={s.fg}><label style={s.label}>Proposals per week: {jobs}</label><input type="range" min={2} max={30} value={jobs} onChange={e=>setJobs(+e.target.value)} style={{width:"100%",accentColor:COLORS.accent}}/></div>
          <div style={s.fg}><label style={{...s.label,display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={boost} onChange={e=>setBoost(e.target.checked)} style={{accentColor:COLORS.accent}}/>Boosting on competitive jobs?</label></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["Weekly proposals",jobs],["Base connects/week",base],["Boost connects/week",boostC],["Total connects/week",total],["Monthly connects",(total*4).toFixed(0)],["Monthly cost","$"+monthlyCost.toFixed(2)]].map(([k,v])=>(
              <div key={k} style={{background:COLORS.surface,borderRadius:8,padding:"12px 16px"}}><div style={{fontSize:11,color:COLORS.muted,marginBottom:4}}>{k}</div><div style={{fontSize:18,fontWeight:700,color:COLORS.accent}}>{v}</div></div>
            ))}
          </div>
        </div>
        <div style={s.card()}>
          <div style={s.cardTitle}>Bidding Psychology — When to Spend Big</div>
          {[
            {conf:"100% — proven track record on similar work",connects:"Bid 150+ connects (Boost)",color:COLORS.green,note:"High bidding justified when win is near-certain."},
            {conf:"90% — strong match, relevant portfolio",connects:"Bid 50–100 connects",color:COLORS.accent,note:"Strong bid. Your profile directly matches the JD."},
            {conf:"70% — decent match, some uncertainty",connects:"Bid 10–20 connects",color:COLORS.yellow,note:"Moderate bid. Client may or may not respond."},
            {conf:"Below 70% or first time in category",connects:"6 connects only or SKIP",color:COLORS.red,note:"Test bid only. Don't pour money into uncertainty."},
          ].map(b=>(
            <div key={b.conf} style={{...s.info(b.color),marginBottom:12}}>
              <div style={{...s.infoT,color:b.color}}>{b.conf}</div>
              <div style={{fontWeight:700,fontSize:14,margin:"4px 0"}}>→ {b.connects}</div>
              <div style={s.infoTxt}>{b.note}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Full Connects Reference</div>
        <div style={{overflowX:"auto"}}>
          <table style={s.table}>
            <thead><tr>{["Item","Cost / Amount","Notes"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>{CONNECTS_DATA.map((c,i)=>(
              <tr key={i} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                <td style={{...s.td,fontWeight:700,color:COLORS.text}}>{c.item}</td>
                <td style={s.td}><span style={s.pill(COLORS.accent)}>{c.value}</span></td>
                <td style={{...s.td,fontSize:12}}>{c.note}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 7: GROWTH ====================
function GrowthView() {
  return (
    <div>
      <div style={s.title}>Profile Growth — Rising Talent to Top Rated</div>
      <div style={s.sub}>Verified roadmap for Saqib (3 jobs already done) and team members under AI Advocate.</div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.green)}>
          <div style={s.cardTitle}>Saqib: Path to Top Rated</div>
          {[
            {phase:"Phase 1 — DONE",goal:"3 jobs completed, 5★ rating, Rising Talent earned",target:"✓ Achieved"},
            {phase:"Phase 2 — Now",goal:"Maintain 100% JSS as new contracts complete",target:"Lock in $1,000+ earnings threshold"},
            {phase:"Phase 3 — Month 1–2",goal:"5+ contracts done with consistent 5★",target:"JSS firmly above 90%"},
            {phase:"Phase 4 — Month 3",goal:"90+ days active + zero violations + completion rate 85%+",target:"Top Rated eligible"},
            {phase:"Phase 5 — Post Top Rated",goal:"Raise rate to $75/hr → apply for Expert-Vetted",target:"$75–$100/hr billing"},
          ].map(p=>(
            <div key={p.phase} style={{...s.info(COLORS.green),marginBottom:10}}>
              <div style={{...s.infoT,color:COLORS.green}}>{p.phase}: {p.goal}</div>
              <div style={s.infoTxt}>Target: {p.target}</div>
            </div>
          ))}
        </div>
        <div style={s.card(COLORS.purple)}>
          <div style={s.cardTitle}>Team Members: Growth Path</div>
          {[
            {step:"Step 1 — Create personal Upwork profile",color:COLORS.accent,detail:"Register. Choose specialty. Complete 100% of fields."},
            {step:"Step 2 — Join AI Advocate agency",color:COLORS.purple,detail:"Accept invite. Agency badge appears. Instant credibility."},
            {step:"Step 3 — Work on real client projects",color:COLORS.green,detail:"Each project → review → JSS → visibility → invites. Compounds."},
            {step:"Step 4 — Earn Rising Talent → Top Rated",color:COLORS.yellow,detail:"2–3 contracts + 5★ + $1000 + 90 days active."},
          ].map(p=>(
            <div key={p.step} style={{...s.info(p.color),marginBottom:10}}>
              <div style={{...s.infoT,color:p.color}}>{p.step}</div>
              <div style={s.infoTxt}>{p.detail}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Top Rated Badge — Expanded Requirements (12 Criteria)</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
          {TOP_RATED_REQS.map(r=>(
            <div key={r.req} style={{background:COLORS.surface,borderRadius:10,padding:16}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:6,color:COLORS.accentGlow}}>{r.req}</div>
              <div style={{fontSize:12,color:COLORS.green,fontWeight:700,marginBottom:6}}>Target: {r.target}</div>
              <div style={{fontSize:12,color:COLORS.subtext,lineHeight:1.6}}>{r.how}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 8: DAILY LOGS ====================
function DailyLogs() {
  const [member,setMember]=useState(TEAM_NAMES[0]);
  const empty={date:"",scanned:"",applied:"",connects:"",titles:"",template:"",response:"",blocker:"",tomorrow:""};
  const [form,setForm]=useState(empty);
  const [logs,setLogs]=useState([]);
  const [loaded,setLoaded]=useState(false);
  useEffect(()=>{(async()=>{const saved=await store.get("daily_logs");if(saved&&Array.isArray(saved))setLogs(saved);setLoaded(true);})();},[]);
  useEffect(()=>{if(!loaded)return;store.set("daily_logs",logs);},[logs,loaded]);
  const upd=(k,v)=>setForm(f=>({...f,[k]:v}));
  const [syncMsg,setSyncMsg]=useState("");
  const submit=async()=>{
    if(!form.date||!form.scanned)return;
    const entry={...form,member,id:Date.now()};
    setLogs(l=>[entry,...l]);
    setForm(empty);
    setSyncMsg("Syncing to Sheet...");
    const r=await pushToSheet("daily_logs",entry);
    setSyncMsg(r.ok?"✓ Synced to Sheet":r.reason==="not_configured"?"ℹ Local only (webhook off)":"⚠ Sync failed");
    setTimeout(()=>setSyncMsg(""),4000);
  };
  const clearAll = () => {
  if (window.confirm("Clear all logs? This cannot be undone."))
    setLogs([]);
};
  const exportLogs=()=>{const rows=[["Date","Member","Scanned","Applied","Connects","Template","Job Titles","Response","Blocker","Tomorrow"]];logs.forEach(l=>rows.push([l.date,l.member,l.scanned,l.applied,l.connects,l.template,l.titles,l.response,l.blocker,l.tomorrow]));downloadCSV("daily_logs.csv",rows);};
  return (
    <div>
      <div style={s.title}>Daily Activity Reports</div>
      <div style={s.sub}>Sadia, Subhan, Hamza, Fiza — each fills this every working session. Auto-syncs to Google Sheet on submit. Export to CSV as fallback.</div>
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        <button onClick={exportLogs} disabled={logs.length===0} style={{...s.btn(COLORS.green,true),opacity:logs.length===0?0.4:1}}>📥 Export to CSV ({logs.length})</button>
        <button onClick={clearAll} disabled={logs.length===0} style={{...s.btn(COLORS.red,true),opacity:logs.length===0?0.4:1}}>🗑️ Clear All</button>
        <span style={{...s.badge(loaded?COLORS.green:COLORS.yellow),alignSelf:"center"}}>{loaded?"✓ Auto-saved":"Loading..."}</span>
        <SyncBadge msg={syncMsg}/>
      </div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.accent)}>
          <div style={s.cardTitle}>Log Your Activity</div>
          <div style={s.fg}><label style={s.label}>Team Member</label><select value={member} onChange={e=>setMember(e.target.value)} style={s.select}>{TEAM_NAMES.map(m=><option key={m}>{m}</option>)}</select></div>
          <div style={s.fg}><label style={s.label}>Date</label><input type="date" style={s.input} value={form.date} onChange={e=>upd("date",e.target.value)}/></div>
          <div style={s.grid(2)}>
            <div style={s.fg}><label style={s.label}>Jobs Scanned</label><input type="number" style={s.input} value={form.scanned} onChange={e=>upd("scanned",e.target.value)} placeholder="e.g. 20"/></div>
            <div style={s.fg}><label style={s.label}>Applications Sent</label><input type="number" style={s.input} value={form.applied} onChange={e=>upd("applied",e.target.value)} placeholder="e.g. 3"/></div>
            <div style={s.fg}><label style={s.label}>Connects Spent</label><input type="number" style={s.input} value={form.connects} onChange={e=>upd("connects",e.target.value)} placeholder="e.g. 18"/></div>
            <div style={s.fg}><label style={s.label}>Template Used</label><select style={s.select} value={form.template} onChange={e=>upd("template",e.target.value)}><option value="">Select...</option>{TEMPLATES.map((t,i)=><option key={i} value={t.label}>{t.label}</option>)}<option>Custom</option><option>N/A</option></select></div>
          </div>
          <div style={s.fg}><label style={s.label}>Job Titles Applied To (one per line)</label><textarea style={{...s.textarea,minHeight:80}} value={form.titles} onChange={e=>upd("titles",e.target.value)} placeholder={"Senior LLM Engineer — AI Startup\nFull Stack SaaS Developer — HealthTech"}/></div>
          <div style={s.fg}><label style={s.label}>Client Responses Received</label><input style={s.input} value={form.response} onChange={e=>upd("response",e.target.value)} placeholder="e.g. 1 response from LLM role — interview scheduled"/></div>
          <div style={s.fg}><label style={s.label}>Blockers Today</label><textarea style={{...s.textarea,minHeight:60}} value={form.blocker} onChange={e=>upd("blocker",e.target.value)} placeholder="e.g. Rate mismatch on 5 roles"/></div>
          <div style={s.fg}><label style={s.label}>Tomorrow's Plan</label><input style={s.input} value={form.tomorrow} onChange={e=>upd("tomorrow",e.target.value)} placeholder="e.g. Focus on LLM + RAG jobs"/></div>
          <button onClick={submit} style={{...s.btn(COLORS.accent),width:"100%"}}>➕ Add to Log</button>
        </div>
        <div style={s.card()}>
          <div style={s.cardTitle}>Recent Activity Log ({logs.length})</div>
          {logs.length===0?(<div style={{color:COLORS.muted,fontSize:13,padding:"40px 0",textAlign:"center"}}>No entries yet. Fill the form and click Add.</div>):logs.map(l=>(
            <div key={l.id} style={{background:COLORS.surface,borderRadius:10,padding:16,marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:10,gap:8,flexWrap:"wrap"}}><span style={s.pill(COLORS.accent)}>{l.member}</span><span style={{fontSize:12,color:COLORS.muted}}>{l.date}</span></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:10}}>
                {[["Scanned",l.scanned],["Applied",l.applied],["Connects",l.connects]].map(([k,v])=>(<div key={k} style={{background:COLORS.card,borderRadius:8,padding:"8px 12px",textAlign:"center"}}><div style={{fontSize:11,color:COLORS.muted}}>{k}</div><div style={{fontWeight:700,fontSize:16}}>{v||"—"}</div></div>))}
              </div>
              {l.titles&&<div style={{fontSize:12,color:COLORS.subtext,marginBottom:6,lineHeight:1.7}}><strong>Applied:</strong> {l.titles.split("\n").slice(0,2).join(" | ")}</div>}
              {l.blocker&&<div style={{fontSize:12,color:COLORS.red}}>🚧 {l.blocker}</div>}
              {l.tomorrow&&<div style={{fontSize:12,color:COLORS.green,marginTop:4}}>→ {l.tomorrow}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 9: COMMISSION ====================
function CommissionView() {
  const tiers={
    source_only:{label:"Source Only (Found + Won, no delivery)",rate:8,color:COLORS.yellow,note:"Team member finds the client, writes proposal, wins the contract — but does no delivery work. Pure 'finder's fee'."},
    source_light:{label:"Source + Light Contribution (QA, comms, docs)",rate:15,color:COLORS.accent,note:"Team member sourced AND contributed lightly: client communication, QA testing, documentation, or coordination."},
    source_heavy:{label:"Source + Heavy Delivery (significant work)",rate:25,color:COLORS.green,note:"Team member sourced AND delivered substantial portions of the work. Highest standard tier. Can be negotiated higher."},
    delivery_only:{label:"Delivery Only (Saqib sourced)",rate:12,color:COLORS.purple,note:"Saqib sourced the client. Team member is just delivering. Commission on hours/work contributed."},
  };
  const [contracts,setContracts]=useState([]);
  const [loaded,setLoaded]=useState(false);
  const [form,setForm]=useState({member:TEAM_NAMES[0],client:"",title:"",gross:"",fee:10,tier:"source_light"});
  const [quickRate,setQuickRate]=useState(15);
  const [quickGross,setQuickGross]=useState(5000);
  const [quickFee,setQuickFee]=useState(10);
  const qUpworkFee=quickGross*(quickFee/100),qNet=quickGross-qUpworkFee,qCommission=qNet*(quickRate/100);
  useEffect(()=>{(async()=>{const saved=await store.get("commissions");if(saved&&Array.isArray(saved))setContracts(saved);setLoaded(true);})();},[]);
  useEffect(()=>{if(loaded)store.set("commissions",contracts);},[contracts,loaded]);
  const u=(k,v)=>setForm(f=>({...f,[k]:v}));
  const currentTier=tiers[form.tier];
  const gross=+form.gross||0,upworkFee=gross*(form.fee/100),net=gross-upworkFee,commission=net*(currentTier.rate/100);
  const [syncMsg,setSyncMsg]=useState("");
  const add=async()=>{
    if(!form.client||!form.gross)return;
    const entry={...form,gross,upworkFee:upworkFee.toFixed(2),net:net.toFixed(2),commission:commission.toFixed(2),tierLabel:currentTier.label,tierRate:currentTier.rate,id:Date.now()};
    setContracts(c=>[entry,...c]);
    setForm({member:TEAM_NAMES[0],client:"",title:"",gross:"",fee:10,tier:"source_light"});
    setSyncMsg("Syncing to Sheet...");
    const r=await pushToSheet("commissions",entry);
    setSyncMsg(r.ok?"✓ Synced to Sheet":r.reason==="not_configured"?"ℹ Local only (webhook off)":"⚠ Sync failed");
    setTimeout(()=>setSyncMsg(""),4000);
  };
  const exportCommissions=()=>{const rows=[["Member","Client","Project","Tier","Tier %","Gross","Upwork Fee","Net","Commission"]];contracts.forEach(c=>rows.push([c.member,c.client,c.title,c.tierLabel,c.tierRate+"%",c.gross,c.upworkFee,c.net,c.commission]));downloadCSV("commissions.csv",rows);};
  const clearAll = () => { 
  if (window.confirm("Clear all contracts?")) 
    setContracts([]); 
};
  return (
    <div>
      <div style={s.title}>Commission Tracker — Tiered Model</div>
      <div style={s.sub}>Four tiers based on contribution. Source-only earns a finder's fee; source+heavy delivery earns the highest standard rate. All rates negotiable upward by Saqib.</div>
      <div style={s.card(COLORS.cyan)}>
        <div style={s.cardTitle}>⚡ Quick Calculator (Custom % — Ad-Hoc Scenarios)</div>
        <div style={{fontSize:12,color:COLORS.subtext,marginBottom:16,lineHeight:1.6}}>Use this when you want to model a custom commission percentage before locking it into a tier. Useful for negotiation prep.</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,alignItems:"start"}}>
          <div>
            <div style={s.fg}><label style={s.label}>Commission Rate: {quickRate}%</label><input type="range" min={5} max={40} value={quickRate} onChange={e=>setQuickRate(+e.target.value)} style={{width:"100%",accentColor:COLORS.cyan}}/></div>
            <div style={s.fg}><label style={s.label}>Gross Contract ($)</label><input type="number" style={s.input} value={quickGross} onChange={e=>setQuickGross(+e.target.value||0)} placeholder="e.g. 5000"/></div>
            <div style={s.fg}><label style={s.label}>Upwork Fee %</label><input type="number" style={s.input} value={quickFee} onChange={e=>setQuickFee(+e.target.value||0)}/></div>
          </div>
          <div style={{background:COLORS.surface,borderRadius:10,padding:16}}>
            {[["Gross","$"+quickGross.toFixed(2),COLORS.text],["Upwork Fee","-$"+qUpworkFee.toFixed(2),COLORS.red],["Net Revenue","$"+qNet.toFixed(2),COLORS.accent],[`Commission (${quickRate}%)`,"$"+qCommission.toFixed(2),COLORS.cyan]].map(([k,v,c])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${COLORS.border}20`}}><span style={{color:COLORS.subtext,fontSize:13}}>{k}</span><span style={{fontWeight:700,fontSize:16,color:c}}>{v}</span></div>
            ))}
            <div style={{fontSize:11,color:COLORS.muted,marginTop:10,fontStyle:"italic"}}>Slider range: 5%–40%. Official tiers: 8 / 12 / 15 / 25.</div>
          </div>
        </div>
      </div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.green)}>
          <div style={s.cardTitle}>Commission Tier Structure</div>
          {Object.entries(tiers).map(([key,t])=>(
            <div key={key} style={{...s.info(t.color),marginBottom:10}}>
              <div style={{...s.infoT,color:t.color}}>{t.label}</div>
              <div style={{fontSize:22,fontWeight:700,color:t.color,margin:"4px 0"}}>{t.rate}% of net</div>
              <div style={s.infoTxt}>{t.note}</div>
            </div>
          ))}
          <div style={s.info(COLORS.cyan)}><div style={s.infoT}>📌 How it works</div><div style={s.infoTxt}>Net = Client Payment − Upwork Fee. Commission = Net × Tier Rate. Saqib reviews each contract and assigns tier based on actual contribution.</div></div>
        </div>
        <div style={s.card()}>
          <div style={s.cardTitle}>Log a Contract</div>
          <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
            <button onClick={exportCommissions} disabled={contracts.length===0} style={{...s.btn(COLORS.green,true),opacity:contracts.length===0?0.4:1,flex:1}}>📥 Export CSV ({contracts.length})</button>
            <button onClick={clearAll} disabled={contracts.length===0} style={{...s.btn(COLORS.red,true),opacity:contracts.length===0?0.4:1}}>🗑️ Clear</button>
            <SyncBadge msg={syncMsg}/>
          </div>
          <div style={s.fg}><label style={s.label}>Team Member</label><select style={s.select} value={form.member} onChange={e=>u("member",e.target.value)}>{TEAM_NAMES.map(m=><option key={m}>{m}</option>)}</select></div>
          <div style={s.fg}><label style={s.label}>Commission Tier</label><select style={s.select} value={form.tier} onChange={e=>u("tier",e.target.value)}>{Object.entries(tiers).map(([k,t])=><option key={k} value={k}>{t.rate}% — {t.label}</option>)}</select></div>
          <div style={s.fg}><label style={s.label}>Client Name</label><input style={s.input} value={form.client} onChange={e=>u("client",e.target.value)} placeholder="e.g. TechStartup Inc"/></div>
          <div style={s.fg}><label style={s.label}>Project Title</label><input style={s.input} value={form.title} onChange={e=>u("title",e.target.value)} placeholder="e.g. LLM Pipeline — 3 months"/></div>
          <div style={s.grid(2)}>
            <div style={s.fg}><label style={s.label}>Gross Contract ($)</label><input type="number" style={s.input} value={form.gross} onChange={e=>u("gross",e.target.value)} placeholder="e.g. 5000"/></div>
            <div style={s.fg}><label style={s.label}>Upwork Fee %</label><input type="number" style={s.input} value={form.fee} onChange={e=>u("fee",+e.target.value)}/></div>
          </div>
          {gross>0&&(
            <div style={{background:COLORS.surface,borderRadius:10,padding:16,marginBottom:16}}>
              {[["Gross","$"+gross.toFixed(2)],["Upwork Fee","-$"+upworkFee.toFixed(2)],["Net Revenue","$"+net.toFixed(2)],[`Commission (${currentTier.rate}%)`,"$"+commission.toFixed(2)]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${COLORS.border}20`}}><span style={{color:COLORS.subtext,fontSize:13}}>{k}</span><span style={{fontWeight:700,fontSize:14,color:k.includes("Commission")?currentTier.color:v.startsWith("-")?COLORS.red:COLORS.text}}>{v}</span></div>
              ))}
            </div>
          )}
          <button onClick={add} style={{...s.btn(COLORS.green),width:"100%"}}>➕ Add Contract + Sync to Sheet</button>
        </div>
      </div>
      {contracts.length>0&&(
        <div style={s.card()}>
          <div style={s.cardTitle}>Commission Log</div>
          <div style={{overflowX:"auto"}}>
            <table style={s.table}>
              <thead><tr>{["Member","Client","Project","Tier","Gross","Net","Commission"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
              <tbody>{contracts.map((c,i)=>(
                <tr key={c.id} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                  <td style={s.td}><span style={s.pill(COLORS.green)}>{c.member}</span></td>
                  <td style={{...s.td,fontWeight:700}}>{c.client}</td>
                  <td style={{...s.td,fontSize:12}}>{c.title}</td>
                  <td style={{...s.td,fontSize:11}}>{c.tierRate}%</td>
                  <td style={s.td}>${c.gross}</td>
                  <td style={{...s.td,color:COLORS.accent}}>${c.net}</td>
                  <td style={{...s.td,color:COLORS.green,fontWeight:700}}>${c.commission}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== VIEW 10: AGENCY ====================
function AgencyView() {
  const ROLES=[
    {role:"Co-Owner / Strategy",         default:"Saqib",  focus:"Drive strategy, win major contracts, deliver senior work, mentor team"},
    {role:"Co-Owner / Operations",       default:"Waqas",  focus:"Strategic oversight, sheet/data ops, marketplace research methodology"},
    {role:"Senior Manager (flexible)",   default:"Zeb",    focus:"Mentorship + oversight, no fixed duties — strategic intervention as needed"},
    {role:"Proposals + Job Hunting",     default:"Sadia",  focus:"Every team member learns: filtering jobs, writing winning proposals, managing daily pipeline"},
    {role:"Profile + Content + SEO",     default:"Subhan", focus:"Every team member learns: profile optimization, portfolio curation, keyword strategy"},
    {role:"Research + Daily Monitoring", default:"Hamza",  focus:"Every team member learns: client research, marketplace trend monitoring, top company tracking"},
    {role:"Research + Scraping + Support",default:"Fiza",  focus:"Every team member learns: company research, data extraction, proposal support"},
  ];
  const [assigns,setAssigns]=useState(ROLES.map(r=>r.default));
  const opts=["Saqib","Waqas","Zeb",...TEAM_NAMES];
  return (
    <div>
      <div style={s.title}>AI Advocate — Agency Setup & Roles</div>
      <div style={s.sub}>Step-by-step to create and manage AI Advocate. Each member keeps personal profile AND appears under agency. Roles are flexible — every member should learn every function.</div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.purple)}>
          <div style={s.cardTitle}>16 Setup Steps</div>
          {[
            {num:1,step:"Create AI Advocate agency account",detail:"Upwork → Profile → Create Agency. Name: AI Advocate"},
            {num:2,step:"Set category",detail:"Category: AI & Machine Learning"},
            {num:3,step:"Write agency bio",detail:"AI/ML + SaaS + GenAI. Mention 5★ track record"},
            {num:4,step:"Add logo",detail:"Professional, clean, minimal. Dark theme."},
            {num:5,step:"Verify payment",detail:"Required before clients can hire"},
            {num:6,step:"Invite Sadia",detail:"Give manager-level access"},
            {num:7,step:"Invite Subhan",detail:"Once profile confirmed"},
            {num:8,step:"Invite Hamza",detail:"Once profile confirmed"},
            {num:9,step:"Invite Fiza",detail:"Once profile confirmed"},
            {num:10,step:"Add portfolio",detail:"5+ flagship projects with descriptions"},
            {num:11,step:"Publish as Public",detail:"Visible to all clients immediately"},
            {num:12,step:"Create agency page",detail:"Photo + overview + testimonials"},
            {num:13,step:"Set rate range",detail:"$75–$200/hr based on complexity"},
            {num:14,step:"Add service offers",detail:"3–5 tiered offerings"},
            {num:15,step:"Monitor monthly",detail:"Update skills + portfolio"},
            {num:16,step:"Gather reviews",detail:"Ask satisfied clients for testimonials"},
          ].map(step=>(
            <div key={step.num} style={s.flowStep(COLORS.purple)}>
              <div style={s.stepNum(COLORS.purple)}>{step.num}</div>
              <div><div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{step.step}</div><div style={{fontSize:12,color:COLORS.subtext}}>{step.detail}</div></div>
            </div>
          ))}
        </div>
        <div>
          <div style={s.card()}>
            <div style={s.cardTitle}>Agency Benefits</div>
            {[
              {b:"✦ Dual Visibility",d:"2× search exposure (personal + agency)"},
              {b:"✦ Agency Badge",d:"Professional team signal on all profiles"},
              {b:"✦ Portfolio Leverage",d:"Access AI Advocate's strong portfolio"},
              {b:"✦ Senior Credibility",d:"Clients see principal-level credentials"},
              {b:"✦ Organic Growth",d:"Real projects build JSS + reviews"},
              {b:"✦ Team Learning",d:"Every member learns every function — cross-training built in"},
            ].map(b=>(
              <div key={b.b} style={{...s.info(COLORS.purple),marginBottom:10}}>
                <div style={{...s.infoT,color:COLORS.purple}}>{b.b}</div>
                <div style={s.infoTxt}>{b.d}</div>
              </div>
            ))}
          </div>
          <div style={{...s.card(COLORS.accent),marginTop:20}}>
            <div style={s.cardTitle}>Team Role Assignment</div>
            <div style={{overflowX:"auto"}}>
              <table style={s.table}>
                <thead><tr>{["Role","Assigned To","Focus"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
                <tbody>{ROLES.map((r,i)=>(
                  <tr key={r.role} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                    <td style={{...s.td,fontWeight:700,fontSize:12}}>{r.role}</td>
                    <td style={s.td}><select value={assigns[i]} onChange={e=>{const a=[...assigns];a[i]=e.target.value;setAssigns(a);}} style={{...s.select,width:120,padding:"6px 8px",fontSize:12}}>{opts.map(o=><option key={o}>{o}</option>)}</select></td>
                    <td style={{...s.td,fontSize:12}}>{r.focus}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div style={{fontSize:11,color:COLORS.muted,marginTop:10,fontStyle:"italic"}}>Roles are starting assignments. Goal: every member becomes capable in every function so the team is resilient.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 11: TOP RATED COMPANIES ====================
function TopRatedCompanies() {
  const [companies,setCompanies]=useState(SEED_COMPANIES);
  const [loaded,setLoaded]=useState(false);
  const [form,setForm]=useState({name:"",url:"",location:"",size:"",skills:"",services:"",package:"",totalEarned:"",overview:"",assigned:TEAM_NAMES_EXT[0]});
  useEffect(()=>{(async()=>{const saved=await store.get("top_rated_companies");if(saved&&Array.isArray(saved)&&saved.length>0)setCompanies(saved);setLoaded(true);})();},[]);
  useEffect(()=>{if(loaded)store.set("top_rated_companies",companies);},[companies,loaded]);
  const u=(k,v)=>setForm(f=>({...f,[k]:v}));
  const [syncMsg,setSyncMsg]=useState("");
  const add=async()=>{
    if(!form.name||!form.url)return;
    const entry={...form,id:Date.now()};
    setCompanies(c=>[...c,entry]);
    setForm({name:"",url:"",location:"",size:"",skills:"",services:"",package:"",totalEarned:"",overview:"",assigned:TEAM_NAMES_EXT[0]});
    setSyncMsg("Syncing to Sheet...");
    const r=await pushToSheet("companies",entry);
    setSyncMsg(r.ok?"✓ Synced to Sheet":r.reason==="not_configured"?"ℹ Local only (webhook off)":"⚠ Sync failed");
    setTimeout(()=>setSyncMsg(""),4000);
  };
  const remove=(idx)=>setCompanies(c=>c.filter((_,i)=>i!==idx));
  const exportSheet=()=>{const rows=[["Company Name","Profile URL","Location","Company Size","Skills","Services","Package","Total Earned","Overview","Assigned"]];companies.forEach(c=>rows.push([c.name,c.url,c.location,c.size,c.skills,c.services,c.package,c.totalEarned||"",c.overview,c.assigned]));downloadCSV("top_rated_companies.csv",rows);};
  const countByMember=TEAM_NAMES_EXT.reduce((acc,n)=>({...acc,[n]:companies.filter(c=>c.assigned===n).length}),{});
  return (
    <div>
      <div style={s.title}>🏢 Top Rated AI Companies — Scraping Tracker</div>
      <div style={s.sub}>Research task: log Top 25 high-earning AI agencies on Upwork. Goal isn't to compete with them — it's to extract patterns and train our system. Data persists, exports to CSV.</div>
      <div style={s.alert(COLORS.cyan)}>
        <span style={{fontSize:20}}>📋</span>
        <div>
          <div style={{fontWeight:700,marginBottom:6,fontSize:14}}>Task: Log Top 25 High-Earning AI Agencies (Pattern-Learning Sample)</div>
          <div style={{fontSize:13,color:COLORS.subtext,lineHeight:1.6}}>Per Saqib: "We are not competing with them — we are learning from a bigger sample and training our AI to learn from all patterns we find." Google Sheet: <a href="https://docs.google.com/spreadsheets/d/1Qy9lhdkds_9F5eDITYuXT_az0Hry5OpYbHS98miI7ZE/edit" target="_blank" rel="noopener noreferrer" style={{color:COLORS.accentGlow}}>open sheet</a></div>
        </div>
      </div>
      <div style={s.grid(4)}>
        {SCRAPING_ASSIGNMENTS.map(a=>(
          <div key={a.member} style={s.card(a.color)}>
            <div style={s.cardTitle}>{a.member}</div>
            <div style={{fontSize:14,fontWeight:700,marginBottom:6}}>{a.range}</div>
            <div style={{fontSize:24,fontWeight:700,color:a.color,marginBottom:4}}>{countByMember[a.member]||0}<span style={{fontSize:14,color:COLORS.muted}}> logged</span></div>
            <span style={s.pill(a.color)}>{a.status}</span>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        <button onClick={exportSheet} style={s.btn(COLORS.green)}>📥 Export to CSV ({companies.length} entries)</button>
        <button
  onClick={() => {
    if (window.confirm("Reset to seed (2 companies)?"))
      setCompanies(SEED_COMPANIES);
  }}
  style={s.btn(COLORS.yellow, true)}
>
  ↺ Reset to Seed
</button>
        <span style={{...s.badge(loaded?COLORS.green:COLORS.yellow),alignSelf:"center"}}>{loaded?"✓ Auto-saved":"Loading..."}</span>
        <SyncBadge msg={syncMsg}/>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Add New Company</div>
        <div style={s.grid(2)}>
          <div>
            <div style={s.fg}><label style={s.label}>Company Name *</label><input style={s.input} value={form.name} onChange={e=>u("name",e.target.value)} placeholder="e.g. Super Cat Technology Limited"/></div>
            <div style={s.fg}><label style={s.label}>Profile URL *</label><input style={s.input} value={form.url} onChange={e=>u("url",e.target.value)} placeholder="https://www.upwork.com/agencies/..."/></div>
            <div style={s.fg}><label style={s.label}>Location</label><input style={s.input} value={form.location} onChange={e=>u("location",e.target.value)} placeholder="e.g. UK, USA, Canada"/></div>
            <div style={s.fg}><label style={s.label}>Company Size</label><input style={s.input} value={form.size} onChange={e=>u("size",e.target.value)} placeholder="e.g. 11-50 workers"/></div>
            <div style={s.fg}><label style={s.label}>Assigned To</label><select style={s.select} value={form.assigned} onChange={e=>u("assigned",e.target.value)}>{TEAM_NAMES_EXT.map(n=><option key={n}>{n}</option>)}</select></div>
          </div>
          <div>
            <div style={s.fg}><label style={s.label}>Skills (comma separated)</label><textarea style={{...s.textarea,minHeight:60}} value={form.skills} onChange={e=>u("skills",e.target.value)} placeholder="Python, LangChain, RAG, FastAPI"/></div>
            <div style={s.fg}><label style={s.label}>Services</label><textarea style={{...s.textarea,minHeight:60}} value={form.services} onChange={e=>u("services",e.target.value)} placeholder="AI & ML, Web Dev, MLOps"/></div>
            <div style={s.fg}><label style={s.label}>Package / Rate</label><input style={s.input} value={form.package} onChange={e=>u("package",e.target.value)} placeholder="e.g. $40 - $150"/></div>
            <div style={s.fg}>
              <label style={s.label}>Total Earned (Upwork tier) — added by Waqas</label>
              <select style={s.select} value={form.totalEarned} onChange={e=>u("totalEarned",e.target.value)}>
                <option value="">Select tier...</option>
                <option value="<$1K">&lt;$1K earned</option>
                <option value="$1K+">$1K+ earned</option>
                <option value="$10K+">$10K+ earned</option>
                <option value="$50K+">$50K+ earned</option>
                <option value="$100K+">$100K+ earned</option>
                <option value="$500K+">$500K+ earned</option>
                <option value="$1M+">$1M+ earned</option>
                <option value="Unknown">Unknown / hidden</option>
              </select>
            </div>
            <div style={s.fg}><label style={s.label}>Overview Summary</label><textarea style={{...s.textarea,minHeight:80}} value={form.overview} onChange={e=>u("overview",e.target.value)} placeholder="Short summary of what the agency does"/></div>
          </div>
        </div>
        <button onClick={add} style={{...s.btn(COLORS.accent),width:"100%"}}>➕ Add Company + Sync to Sheet</button>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Logged Companies ({companies.length} / 25 target)</div>
        <div style={{overflowX:"auto"}}>
          <table style={s.table}>
            <thead><tr>{["#","Company","Location","Size","Package","Total Earned","Assigned","Actions"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>{companies.map((c,i)=>(
              <tr key={c.id||i} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                <td style={s.td}>{i+1}</td>
                <td style={s.td}><div style={{fontWeight:700,fontSize:13}}>{c.name}</div><a href={c.url} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:COLORS.accentGlow}}>{c.url?.substring(0,50)}...</a></td>
                <td style={{...s.td,fontSize:12}}>{c.location}</td>
                <td style={{...s.td,fontSize:12}}>{c.size}</td>
                <td style={{...s.td,fontSize:12}}>{c.package}</td>
                <td style={s.td}>{c.totalEarned?<span style={s.pill(COLORS.green)}>{c.totalEarned}</span>:<span style={{color:COLORS.muted,fontSize:11}}>—</span>}</td>
                <td style={s.td}><span style={s.pill(COLORS.accent)}>{c.assigned}</span></td>
                <td style={s.td}><button onClick={()=>remove(i)} style={{...s.btn(COLORS.red,true),padding:"4px 10px",fontSize:11}}>×</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 12: BOOST ====================
function BoostProposalsView() {
  return (
    <div>
      <div style={s.title}>🚀 Boost Proposals — Upwork-Official Process</div>
      <div style={s.sub}>Content sourced directly from Upwork's official YouTube tutorial. Boosting moves your proposal to the top of the client's list so they see you first.</div>
      <div style={s.alert(COLORS.accent)}>
        <span style={{fontSize:20}}>🎥</span>
        <div>
          <div style={{fontWeight:700,marginBottom:4,fontSize:14}}>Reference Source</div>
          <div style={{fontSize:13,color:COLORS.subtext,lineHeight:1.6}}>"How To Boost Your Proposal on Upwork" — official Upwork YouTube channel, March 2026. Saqib's recommended video. <a href="https://www.youtube.com/watch?v=83lYrzgUdkA" target="_blank" rel="noopener noreferrer" style={{color:COLORS.accentGlow}}>Watch video</a></div>
        </div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>The Boost Workflow — 9 Steps (Verified Upwork-Official)</div>
        {BOOST_STEPS.map(step=>(
          <div key={step.num} style={s.flowStep(COLORS.accent)}>
            <div style={s.stepNum(COLORS.accent)}>{step.num}</div>
            <div><div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{step.title}</div><div style={{fontSize:12,color:COLORS.subtext,lineHeight:1.6}}>{step.detail}</div></div>
          </div>
        ))}
      </div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.green)}>
          <div style={s.cardTitle}>When to Boost (HIGH confidence required)</div>
          <div style={s.info(COLORS.green)}>
            <div style={s.infoT}>✓ Boost when:</div>
            <div style={s.infoTxt}>• You've passed all 8 Job Eval filters<br/>• Job is a perfect skill match<br/>• Client budget is meaningful ($2K+)<br/>• Fewer than 20 proposals already submitted<br/>• You have proof points that directly match</div>
          </div>
          <div style={s.info(COLORS.red)}>
            <div style={{...s.infoT,color:COLORS.red}}>✗ Don't boost when:</div>
            <div style={s.infoTxt}>• 50+ proposals already in<br/>• Low budget job<br/>• You don't have direct proof for their problem<br/>• Client has poor reviews or unverified payment<br/>• You're just testing the waters</div>
          </div>
        </div>
        <div style={s.card(COLORS.yellow)}>
          <div style={s.cardTitle}>Boost Auction Strategy</div>
          <div style={s.info(COLORS.yellow)}><div style={s.infoT}>How the auction works</div><div style={s.infoTxt}>Per Upwork: "The more Connects you add, the higher your proposal will rank on that list." Upwork shows you a preview of your spot before sending. Goal: land in the top 3 visible proposals.</div></div>
          <div style={s.info(COLORS.accent)}><div style={s.infoT}>Smart bidding</div><div style={s.infoTxt}>1. Check Freelancer Plus — see exact competitor bid ranges<br/>2. Bid just above 4th place to claim top-3 spot<br/>3. Don't blindly outbid #1 — diminishing returns<br/>4. Combine boost with a tight, on-target cover letter</div></div>
          <div style={s.info(COLORS.purple)}><div style={s.infoT}>Result</div><div style={s.infoTxt}>Per Upwork: "Your application goes out with a boosted badge and gets featured higher on the list."</div></div>
        </div>
      </div>
    </div>
  );
}

// ==================== VIEW 13: VERIFICATION ====================
function VerificationView() {
  return (
    <div>
      <div style={s.title}>✓ System Verification — Aligned with Upwork Official</div>
      <div style={s.sub}>Side-by-side proof that AI Advocate's system follows Upwork's official guidance. Every figure cross-referenced. Where we are uncertain, we say so.</div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Alignment Matrix — Our System vs Upwork Official</div>
        <div style={{overflowX:"auto"}}>
          <table style={s.table}>
            <thead><tr>{["Feature","Our System","Upwork Official","Status"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>{ALIGNMENT_CHECKS.map((c,i)=>(
              <tr key={i} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                <td style={{...s.td,fontWeight:700,fontSize:12}}>{c.feature}</td>
                <td style={{...s.td,fontSize:12}}>{c.ourSystem}</td>
                <td style={{...s.td,fontSize:12}}>{c.upworkOfficial}</td>
                <td style={s.td}><span style={s.pill(c.status==="aligned"?COLORS.green:c.status==="verify"?COLORS.yellow:COLORS.purple)}>{c.status==="aligned"?"✓ ALIGNED":c.status==="verify"?"⚠ VERIFY":"i INTERNAL"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div style={{...s.info(COLORS.cyan),marginTop:16}}><div style={s.infoT}>Honesty note</div><div style={s.infoTxt}>Items marked "VERIFY" are areas where Upwork's policies have changed historically — always check the current Upwork Help Center before relying on these. Items marked "INTERNAL" are AI Advocate's own rules based on marketplace observation, not Upwork policy.</div></div>
      </div>
      <div style={s.card()}>
        <div style={s.cardTitle}>Power-Ups — Ways to Make This System Even Stronger (All Verified)</div>
        <div style={{overflowX:"auto"}}>
          <table style={s.table}>
            <thead><tr>{["Tool / Feature","Cost","Benefit","Status"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
            <tbody>{POWER_UPS.map((p,i)=>(
              <tr key={i} style={{background:i%2===0?"transparent":COLORS.surface+"40"}}>
                <td style={{...s.td,fontWeight:700,fontSize:12}}>{p.tool}</td>
                <td style={{...s.td,fontSize:12}}>{p.cost}</td>
                <td style={{...s.td,fontSize:12}}>{p.benefit}</td>
                <td style={s.td}><span style={s.pill(p.verified?COLORS.green:COLORS.yellow)}>{p.verified?"✓ Verified":"To Verify"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <div style={s.grid(2)}>
        <div style={s.card(COLORS.green)}>
          <div style={s.cardTitle}>What We Got From Research</div>
          <ul style={{margin:0,paddingLeft:18,color:COLORS.subtext,fontSize:13,lineHeight:1.8}}>
            <li>Boost mechanism + workflow (Upwork YouTube, March 2026)</li>
            <li>Top Rated badge requirements (Upwork Help Center)</li>
            <li>Fee tier structure (Upwork pricing pages — verify regularly)</li>
            <li>Connect pricing model ($0.15/connect standard)</li>
            <li>JSS, completion rate, response rate criteria</li>
            <li>Banned categories — internal pattern recognition from marketplace</li>
          </ul>
        </div>
        <div style={s.card(COLORS.yellow)}>
          <div style={s.cardTitle}>What Still Needs Live Verification</div>
          <ul style={{margin:0,paddingLeft:18,color:COLORS.subtext,fontSize:13,lineHeight:1.8}}>
            <li>Exact current fee schedule (Upwork has shifted between flat and tiered)</li>
            <li>Connect bundle pricing for Freelancer Plus</li>
            <li>Boost maximum connect cap per job</li>
            <li>Specialized Profile slot count and rules</li>
            <li>Project Catalog eligibility</li>
          </ul>
          <div style={{fontSize:11,color:COLORS.muted,marginTop:10,fontStyle:"italic"}}>Each team member's homework: verify one of these on Upwork directly and report back.</div>
        </div>
      </div>
    </div>
  );
}

// ==================== TABS + APP ====================
const TABS = [
  "🏠 Overview","👤 Profile","💰 Fees","🔍 Job Eval","✉️ Proposals",
  "⚡ Connects","📈 Growth","📋 Daily Logs","🎯 Commission","🚀 Agency",
  "🏢 Top Rated Cos","🚀 Boost","✓ Verification"
];
const VIEWS = [Overview,ProfileView,FeesView,JobEvalView,ProposalView,ConnectsView,GrowthView,DailyLogs,CommissionView,AgencyView,TopRatedCompanies,BoostProposalsView,VerificationView];

export default function App() {
  const [tab,setTab]=useState(0);
  const View=VIEWS[tab];
  return (
    <div style={s.app}>
      <div style={s.header}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:40,height:40,background:"linear-gradient(135deg,#3B82F6,#8B5CF6)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700}}>AI</div>
          <div>
            <div style={{fontSize:18,fontWeight:700,background:"linear-gradient(135deg,#60A5FA,#A78BFA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>AI Advocate — Upwork Ops</div>
            <div style={{fontSize:11,color:COLORS.muted}}>Team Management System • Saqib Shahzad • Sugar Land TX • v2</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <span style={s.badge(COLORS.green)}>LIVE</span>
          <span style={s.badge(COLORS.accent)}>v3 — 4 MEMBERS</span>
          <span style={s.badge(COLORS.cyan)}>SHEETS SYNC</span>
          <span style={s.badge(COLORS.purple)}>PERSISTENT</span>
        </div>
      </div>
      <div style={s.nav}>
        {TABS.map((t,i)=><button key={t} style={s.navBtn(tab===i)} onClick={()=>setTab(i)}>{t}</button>)}
      </div>
      <div style={s.content}><View/></div>
    </div>
  );
}
