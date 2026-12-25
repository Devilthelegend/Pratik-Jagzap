/* ============ Data ============ */
const experience = [
  {
    role: "Cisco Systems — <b>Software Engineer</b>",
    meta: "Bengaluru, India · Aug 2025 – Present",
    points: [
      "Designed and built an end-to-end backend document-processing pipeline in Python — ingestion, chunking, embedding generation, vector indexing, and keyword reranking — improving retrieval efficiency.",
      "Built a provider-agnostic LLM inference layer with retry logic, exponential backoff, and failure isolation, plus a Redis caching layer on high-traffic ML endpoints for reliability and response consistency.",
      "Developed a configurable, event-driven workflow orchestration service with stateful multi-step execution, tool orchestration, and memory management to automate document Q&A end-to-end.",
      "Contributed across the SDLC — code review, unit/regression testing, debugging, and deployment — with product and engineering teams.",
    ],
  },
  {
    role: "QSpiders — <b>Python Backend Intern</b>",
    meta: "India · Jun 2024 – Dec 2024",
    points: [
      "Designed and shipped 15+ Django REST APIs with validation, serialization, and structured exception handling; containerized with Docker and deployed to AWS EC2.",
      "Improved API response times by 30% by profiling slow endpoints, rewriting PostgreSQL query plans, and adding composite indexes.",
      "Reduced code duplication by ~40% through modular service refactoring, improving maintainability and iteration speed.",
    ],
  },
];

const projects = [
  {
    icon: "🛡️", name: "mcp-guard",
    tagline: "Security Firewall & HTTP/SSE Gateway for MCP Servers",
    desc: "Zero-dependency Python security firewall sitting between AI agents and stdio or HTTP/SSE MCP servers. Blocks tool poisoning and rug-pulls via SHA-256 mcp.lock pinning, indirect prompt injection, secret leaks (DLP redaction), SSRF, command injection, and path traversal — with HMAC hash-chained audit logs, OWASP ASI01–ASI10 mapping, Prometheus metrics, and a live SOC dashboard (0.29 ms p50 / 0.84 ms p95 / 1.30 ms p99 local latency).",
    tags: ["Python", "MCP", "AI Security", "HTTP/SSE", "DLP", "OWASP ASI", "Docker"],
    repo: "https://github.com/Devilthelegend/mcp-guard",
    arch: `flowchart TB
  AG["AI Agent / MCP Client"] <-->|"stdio / HTTP / SSE"| GW["mcp-guard Gateway"]
  subgraph Pipe["Security Pipeline (Zero Deps)"]
    direction TB
    A1["Auth + Rate Limiting"] --> A2["Policy + RBAC + SSRF<br/>command / path guards"]
    A2 --> A3["DLP + Prompt Injection<br/>mcp.lock SHA-256 pinning"]
    A3 --> A4["OWASP ASI01-ASI10<br/>HMAC hash-chained audit"]
  end
  GW --> A1
  A4 <--> SRV["MCP Server(s)"]
  A4 -.-> UI["Live SOC Dashboard :8090"]
  A4 -.-> OPS["Prometheus /metrics<br/>Alerts + SOC Reports"]`,
  },
  {
    icon: "🧠", name: "NexusAI",
    tagline: "Multi-Tenant AI Knowledge Platform",
    desc: "Multi-tenant platform returning document-grounded, cited answers via a hybrid RAG pipeline, streaming chat, and tool-using agents — every tenant isolated by workspace_id. Async ingestion with idempotent checksums and dead-letter/replay, plus hybrid retrieval fused with Reciprocal Rank Fusion.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Qdrant", "RAG", "LLMs", "Docker"],
    repo: "https://github.com/Devilthelegend/Nexus-ai-",
    arch: `flowchart TB
  U["Client / Chat UI"] -->|JWT auth| API["FastAPI API v1"]
  API --> MT["Multi-tenant guard<br/>workspace_id isolation"]
  subgraph Ingest["Async Ingestion"]
    direction TB
    API -->|file / URL| Q["Celery + Redis queue"]
    Q --> W["Ingestion workers"]
    W --> EX["Extract to Chunk to Embed<br/>idempotent checksum"]
    EX --> VDB[("Qdrant<br/>vector index")]
    EX --> PG[("PostgreSQL<br/>docs / chunks / meta")]
    W -. failures .-> DLQ["Dead-letter / replay"]
  end
  subgraph RAG["Query / RAG"]
    direction TB
    MT --> SC{"Semantic<br/>answer cache"}
    SC -->|miss| RET["Hybrid retrieval<br/>dense + keyword"]
    RET --> RRF["Reciprocal Rank Fusion<br/>rerank to token budget"]
    RRF --> LLM["LLM inference layer<br/>retry + backoff + failover"]
    LLM --> AG["Agent: tools + memory"]
    AG --> ANS["Cited answer (SSE stream)"]
    SC -->|hit| ANS
  end
  RET --> VDB
  RET --> PG
  ANS --> U`,
  },
  {
    icon: "⚙️", name: "Taskk-Queue",
    tagline: "Distributed Task Queue",
    desc: "Distributed async task queue built from scratch with priority scheduling, delayed execution, exponential-backoff retries, dead-letter queues, and worker concurrency. Atomic dequeue via Redis + Lua. Sustained ~120 tasks/sec across 10,000+ tasks and recovered 97% under 30% simulated failures.",
    tags: ["Python", "Redis", "Lua", "Docker"],
    repo: "https://github.com/Devilthelegend/Taskk-Queue",
    arch: `flowchart TB
  P["Producers<br/>enqueue (idempotent)"] --> PQ
  P --> DQ
  subgraph REDIS["Redis"]
    direction TB
    PQ["Priority queues"]
    DQ["Delayed / scheduled"]
    LUA["Lua: atomic dequeue<br/>no double delivery"]
  end
  DQ -->|due| PQ
  PQ --> WK["Workers<br/>concurrency + heartbeats"]
  WK -->|success| DONE["Completed"]
  WK -->|fail| RT{"Retry?<br/>exp. backoff"}
  RT -->|yes| PQ
  RT -->|max retries| DLQ["Dead-letter queue"]
  WK --> M["Metrics / dashboard"]`,
  },
  {
    icon: "🔀", name: "FlowSync",
    tagline: "Workflow Orchestration Engine",
    desc: "Durable engine executing business processes as DAGs with sequential/parallel steps, conditional branching, retries, and checkpoint recovery. PostgreSQL job queue using SELECT ... FOR UPDATE SKIP LOCKED, Kahn's topological sort for cycle detection, and a REST API with manual, webhook, and cron triggers.",
    tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy (async)", "DAG"],
    repo: "https://github.com/Devilthelegend/Flowsync",
    arch: `flowchart TB
  subgraph Trig["Triggers"]
    direction TB
    MAN["Manual"]
    WH["Webhook"]
    CR["Cron scheduler"]
  end
  MAN --> API
  WH --> API
  CR --> API
  API["FastAPI<br/>workflows / executions / triggers"] --> VAL["DAG validator<br/>Kahn topological sort<br/>cycle detection"]
  VAL --> DB[("PostgreSQL<br/>workflows / runs / jobs")]
  subgraph Exec["Distributed Execution"]
    direction TB
    JQ["Job queue<br/>SELECT ... FOR UPDATE<br/>SKIP LOCKED"] --> WK["Workers"]
    WK --> ORCH["Orchestrator<br/>sequential / parallel<br/>branching + retries"]
    ORCH --> CP["Checkpoint recovery"]
  end
  DB --> JQ
  ORCH --> DB`,
  },
  {
    icon: "🚦", name: "Congestion Intelligence",
    tagline: "Flipkart Bengaluru Traffic Challenge — Round 2",
    desc: "Event-driven congestion-intelligence system for city-scale traffic optimization, qualified for Round 2 of the Flipkart Bengaluru Traffic Management Challenge.",
    tags: ["Python", "Event-Driven", "Real-Time"],
    repo: "https://github.com/Devilthelegend/-Event-Driven-Congestion-Intelligence-for-Bengaluru",
  },
];

const prs = [
  { num: "#287", url: "https://github.com/tirth8205/code-review-graph/pull/287", text: "Resolved a CLI startup failure by redesigning environment detection across Poetry and uv virtual environments; added 15 regression tests covering edge-case paths." },
  { num: "#527", url: "https://github.com/tirth8205/code-review-graph/pull/527", text: "Diagnosed and fixed a silent graph-traversal bug producing incorrect edge direction across 5 call sites — the root cause of incorrect criticality scoring; added 3 regression tests." },
  { num: "#529", url: "https://github.com/tirth8205/code-review-graph/pull/529", text: "Fixed a production crash from nested SQLite transaction starts by extracting a shared transaction guard, eliminating a class of concurrency errors." },
];

const skills = [
  { icon: "▹", title: "Languages", items: ["Python", "C++", "SQL"] },
  { icon: "▹", title: "Backend", items: ["FastAPI", "Django REST", "RESTful APIs", "Celery", "JWT & RBAC"] },
  { icon: "▹", title: "Databases", items: ["PostgreSQL", "MySQL", "Redis", "SQLite", "Qdrant", "pgvector"] },
  { icon: "▹", title: "Distributed Systems", items: ["Task Queues", "Async Processing", "Caching", "Workflow Orchestration", "Concurrency", "DAG Scheduling"] },
  { icon: "▹", title: "AI Engineering", items: ["RAG Pipelines", "LLM Integration", "Agentic Workflows", "Hugging Face", "OpenAI API"] },
  { icon: "▹", title: "Cloud & DevOps", items: ["AWS", "Docker", "CI/CD", "Git"] },
  { icon: "▹", title: "CS Fundamentals", items: ["DSA", "OOP", "System Design", "LLD", "Concurrency", "PyTest"] },
];

/* ============ Render ============ */
const $ = (s) => document.querySelector(s);
const make = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

$("#timeline").append(...experience.map((e) => make(`
  <article class="exp reveal">
    <div class="exp__head"><div class="exp__role">${e.role}</div><div class="exp__meta">${e.meta}</div></div>
    <ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>
  </article>`)));

$("#projectCards").append(...projects.map((p, idx) => {
  const card = make(`
  <article class="card reveal">
    <div class="card__top"><span class="card__icon">${p.icon}</span>
      <div class="card__links"><a href="${p.repo}" target="_blank" rel="noopener" aria-label="GitHub repo">GitHub ↗</a></div>
    </div>
    <h3>${p.name}</h3>
    <p style="color:var(--accent);font-size:.85rem;margin-top:-6px;">${p.tagline}</p>
    <p class="card__desc">${p.desc}</p>
    <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    ${p.arch ? `<button class="btn-arch" data-arch="${idx}">🗺 View Architecture</button>` : ""}
  </article>`);
  return card;
}));

$("#ossPrs").append(...prs.map((p) => make(`
  <div class="pr reveal"><span class="pr__num"><a href="${p.url}" target="_blank" rel="noopener">PR ${p.num}</a></span><p>${p.text}</p></div>`)));

$("#skills-grid").append(...skills.map((s) => make(`
  <div class="skill-group reveal"><h3><i>${s.icon}</i>${s.title}</h3>
    <div class="chips">${s.items.map((i) => `<span class="chip">${i}</span>`).join("")}</div></div>`)));

$("#year").textContent = new Date().getFullYear();

/* ============ Scroll reveal ============ */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ============ Nav + scroll progress + back-to-top ============ */
const nav = $("#nav"), navLinks = $("#navLinks"), progress = $("#progress"), toTop = $("#toTop");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", y > 600);
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
$("#navBurger").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

const sections = [...document.querySelectorAll("main section[id]")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      navLinks.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { threshold: 0.4 });
sections.forEach((s) => spy.observe(s));

/* ============ Theme toggle ============ */
const root = document.documentElement, tBtn = $("#themeToggle");
const setTheme = (t) => { root.setAttribute("data-theme", t); tBtn.textContent = t === "dark" ? "🌙" : "☀️"; localStorage.setItem("theme", t); };
setTheme(localStorage.getItem("theme") || "dark");
tBtn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

/* ============ Typed role ============ */
const roles = ["Software Engineer", "Backend Developer", "Distributed Systems", "AI / RAG Engineer"];
const roleEl = $("#typedRole");
let ri = 0, ci = 0, deleting = false;
(function type() {
  const word = roles[ri];
  roleEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) ci++;
  else if (deleting && ci > 0) ci--;
  else { deleting = !deleting; if (!deleting) ri = (ri + 1) % roles.length; }
  let delay = 90;
  if (deleting) delay = 45;
  else if (ci === word.length) delay = 1400;
  setTimeout(type, delay);
})();

/* ============ Stat counters ============ */
const animateCount = (el) => {
  const target = Number.parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
  const decimals = target % 1 !== 0 ? 1 : 0;
  let cur = 0; const step = target / 60;
  const tick = () => {
    cur += step;
    if (cur >= target) { el.textContent = target.toFixed(decimals) + suffix; return; }
    el.textContent = cur.toFixed(decimals) + suffix; requestAnimationFrame(tick);
  };
  tick();
};
const statIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); statIO.unobserve(en.target); } });
}, { threshold: 0.6 });
document.querySelectorAll(".stat__num").forEach((el) => statIO.observe(el));

/* ============ Bot: active / inactive indicator ============ */
const bot = $("#bot"), botStatus = $("#botStatus"), bubble = $("#botBubble");
const greetings = [
  "👋 Hey! I'm Pratik's assistant.",
  "Scroll down to explore the projects!",
  "Backend • Distributed Systems • AI",
  "Open to new opportunities 🚀",
];
let gi = 0, bubbleTimer;
const showBubble = (msg) => {
  bubble.textContent = msg; bubble.classList.add("show");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 3800);
};
const setActive = (active) => {
  bot.classList.toggle("inactive", !active);
  botStatus.textContent = active ? "Active" : "Away";
  if (active) showBubble("I'm back online! 🟢");
};
// Active when the tab is visible + user recently interacted; goes inactive on tab hidden or idle.
document.addEventListener("visibilitychange", () => setActive(!document.hidden));
let idle;
const resetIdle = () => {
  if (!document.hidden) { bot.classList.remove("inactive"); botStatus.textContent = "Active"; }
  clearTimeout(idle);
  idle = setTimeout(() => { bot.classList.add("inactive"); botStatus.textContent = "Idle"; }, 45000);
};
["mousemove", "keydown", "scroll", "touchstart"].forEach((e) => window.addEventListener(e, resetIdle, { passive: true }));
resetIdle();
setTimeout(() => { if (!bot.classList.contains("chat-open")) showBubble(greetings[gi % greetings.length]); }, 1400);

/* ============ Architecture diagram modal (Mermaid) ============ */
const modal = $("#archModal"), archBody = $("#archBody"), archTitle = $("#archTitle");
let archSeq = 0;

const openArch = async (p) => {
  archTitle.textContent = p.name + " — Architecture";
  archBody.innerHTML = '<span class="mermaid-loading">Rendering diagram…</span>';
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const theme = root.getAttribute("data-theme") === "light" ? "neutral" : "dark";
  try {
    if (typeof mermaid === "undefined") throw new Error("Mermaid not loaded");
    mermaid.initialize({
      startOnLoad: false, theme, securityLevel: "loose",
      themeVariables: { fontFamily: "Inter, sans-serif", primaryColor: "#6ea8fe", lineColor: "#9aa6be" },
      flowchart: { curve: "basis", useMaxWidth: true, htmlLabels: true },
    });
    const { svg } = await mermaid.render("archSvg" + archSeq++, p.arch);
    archBody.innerHTML = svg;
  } catch (err) {
    archBody.innerHTML = '<span class="mermaid-loading">Diagram unavailable (offline). Reconnect and retry.</span>';
    console.error(err);
  }
};

const closeArch = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll(".btn-arch").forEach((btn) =>
  btn.addEventListener("click", () => openArch(projects[Number(btn.dataset.arch)])));
modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeArch));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeArch(); });

/* ============ Copy-to-clipboard + toast ============ */
const toast = $("#toast");
let toastTimer;
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
};

document.querySelectorAll("[data-copy]").forEach((el) =>
  el.addEventListener("click", async () => {
    const text = el.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    showToast("✓ Email copied to clipboard");
  }));

/* ============ "Ask about Pratik" — grounded scripted assistant ============ */
/* Stage 1: intent matching over the resume data above (no LLM, no keys, offline).
   Stage 2 will swap `answer()` for a real LLM behind a serverless proxy. */
const A = {
  greeting: () => `Hi! 👋 I'm Pratik's portfolio guide. Ask me about his <b>experience</b>, <b>projects</b>, <b>skills</b>, or <b>how to get in touch</b>. Try a suggestion below 👇`,
  about: () => `Pratik is a <b>Software Engineer at Cisco</b> focused on backend engineering, distributed systems, and RAG-based LLM applications. He builds production services in Python with FastAPI & Django — task queues, workflow orchestration, hybrid retrieval, and LLM inference layers.`,
  experience: () => `<b>Cisco — Software Engineer</b> (Aug 2025–present): built an end-to-end RAG document-processing pipeline, a provider-agnostic LLM inference layer (retry + backoff + failover) with Redis caching, and an event-driven workflow orchestration service.<br><br><b>QSpiders — Python Backend Intern</b>: shipped 15+ Django REST APIs, cut response times ~30%, and containerized with Docker on AWS EC2.`,
  projects: () => `Here are Pratik's highlighted projects:<br>${projects.map((p) => `${p.icon} <b>${p.name}</b> — ${p.tagline}`).join("<br>")}<br><br>Ask me about any one, e.g. "Tell me about NexusAI".`,
  skills: () => skills.map((s) => `<b>${s.title}:</b> ${s.items.join(", ")}`).join("<br>"),
  ai: () => `Pratik's AI engineering: RAG pipelines, LLM integration, agentic workflows, hybrid retrieval (dense + keyword) fused with Reciprocal Rank Fusion, and provider-agnostic inference layers. <b>NexusAI</b> is his flagship RAG platform.`,
  distributed: () => `Distributed-systems work: task queues, async processing, caching, workflow orchestration (DAGs), concurrency, and queue design — see <b>Taskk-Queue</b> and <b>FlowSync</b>.`,
  oss: () => `Pratik has <b>3 merged open-source PRs</b> into the <i>code-review-graph</i> project — fixing a CLI startup failure, a graph-traversal correctness bug, and a production crash from nested SQLite transactions, each with regression tests.`,
  education: () => `🎓 <b>B.Tech in Computer Engineering.</b> Based in Bengaluru, India.`,
  location: () => `📍 Pratik is based in <b>Bengaluru, India</b> and open to new opportunities.`,
  contact: () => `Here's how to reach Pratik:<br>📧 <a href="mailto:pratikjagzap530@gmail.com">pratikjagzap530@gmail.com</a><br>💼 <a href="https://www.linkedin.com/in/pratik-jagzap" target="_blank" rel="noopener">LinkedIn</a><br>💻 <a href="https://github.com/Devilthelegend" target="_blank" rel="noopener">GitHub</a><br>He's open to new opportunities 🚀`,
  resume: () => `📄 You can <a href="Pratik_Jagzap_Resume.pdf" download>download Pratik's résumé (PDF)</a> — or use the <b>Resume</b> button at the top of the page.`,
  thanks: () => `You're welcome! 😊 Anything else you'd like to know about Pratik?`,
  project: (p) => `${p.icon} <b>${p.name}</b> — ${p.tagline}<br>${p.desc}<br><br><b>Stack:</b> ${p.tags.join(", ")}<br><a href="${p.repo}" target="_blank" rel="noopener">View on GitHub ↗</a>`,
};

const projIntents = [
  { keys: ["mcp-guard", "mcp guard", "mcp", "firewall", "soc dashboard", "dlp", "tool poisoning", "rug pull", "rug-pull"], i: 0 },
  { keys: ["nexus", "knowledge platform", "multi-tenant"], i: 1 },
  { keys: ["taskk", "task queue", "task-queue", "taskqueue"], i: 2 },
  { keys: ["flowsync", "flow sync", "workflow", "orchestrat", " dag"], i: 3 },
  { keys: ["congestion", "traffic", "flipkart"], i: 4 },
];
const intents = [
  { keys: ["hi ", "hello", "hey", "greet", "who are you"], reply: A.greeting },
  { keys: ["about", "summary", "who is", "yourself", "background"], reply: A.about },
  { keys: ["experience", "work", "job", "career", "cisco", "qspiders", "intern", "employ"], reply: A.experience },
  { keys: ["project", "built", "build", "portfolio", "made", "apps"], reply: A.projects },
  { keys: ["skill", "tech", "stack", "technolog", "tools", "language", "framework"], reply: A.skills },
  { keys: ["rag", "llm", " ai ", "a.i", "machine learning", " ml ", "agent", "vector", "embedding"], reply: A.ai },
  { keys: ["distributed", "concurrency", "scal", "system design", "async", "caching"], reply: A.distributed },
  { keys: ["open source", "open-source", "opensource", "source", "oss", "pull request", " pr ", " prs ", "contribut", "github contrib", "merged"], reply: A.oss },
  { keys: ["education", "degree", "college", "study", "b.tech", "btech", "university", "graduat"], reply: A.education },
  { keys: ["location", "where", "based", "city", "country", "relocat"], reply: A.location },
  { keys: ["resume", "cv", "download", "curriculum"], reply: A.resume },
  { keys: ["contact", "hire", "email", "reach", "available", "opportunit", "linkedin", "connect", "recruit"], reply: A.contact },
  { keys: ["thank", "thx"], reply: A.thanks },
];

const answer = (raw) => {
  const q = " " + raw.toLowerCase().trim() + " ";
  let best = null, bestScore = 0;
  const score = (keys) => keys.reduce((n, k) => n + (q.includes(k) ? 1 : 0), 0);
  projIntents.forEach((pi) => { const s = score(pi.keys); if (s > bestScore) { bestScore = s; best = () => A.project(projects[pi.i]); } });
  intents.forEach((it) => { const s = score(it.keys); if (s > bestScore) { bestScore = s; best = it.reply; } });
  if (best && bestScore > 0) return best();
  return `I can tell you about Pratik's <b>experience</b>, <b>projects</b> (mcp-guard, NexusAI, Taskk-Queue, FlowSync), <b>skills / tech stack</b>, <b>open-source work</b>, or <b>how to contact him</b>. Try a suggestion below 👇`;
};

const chatEl = $("#botChat"), chatLog = $("#botChatLog"), chatForm = $("#botChatForm"),
  chatInput = $("#botChatInput"), chatChips = $("#botChatChips"), chatClose = $("#botChatClose");
let chatStarted = false;
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const addMsg = (html, who) => {
  const el = document.createElement("div");
  el.className = "msg msg--" + who;
  el.innerHTML = html;
  chatLog.appendChild(el);
  chatLog.scrollTop = chatLog.scrollHeight;
};
const respond = (q) => {
  const typing = document.createElement("div");
  typing.className = "msg msg--bot msg--typing";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatLog.appendChild(typing);
  chatLog.scrollTop = chatLog.scrollHeight;
  setTimeout(() => { typing.className = "msg msg--bot"; typing.innerHTML = answer(q); chatLog.scrollTop = chatLog.scrollHeight; }, 480);
};
const sendQuery = (q) => {
  const text = q.trim();
  if (!text) return;
  addMsg(escapeHtml(text), "user");
  chatInput.value = "";
  respond(text);
};
const chatSuggestions = ["Tell me about mcp-guard", "His experience?", "Tell me about NexusAI", "Tech stack?", "Open-source work?", "Download résumé?", "How to contact?"];
const renderChips = () => {
  chatChips.innerHTML = "";
  chatSuggestions.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c;
    b.addEventListener("click", () => sendQuery(c));
    chatChips.appendChild(b);
  });
};
const openChat = () => {
  bot.classList.add("chat-open");
  chatEl.setAttribute("aria-hidden", "false");
  if (!chatStarted) { chatStarted = true; addMsg(A.greeting(), "bot"); renderChips(); }
  setTimeout(() => chatInput.focus(), 220);
};
const closeChat = () => { bot.classList.remove("chat-open"); chatEl.setAttribute("aria-hidden", "true"); };

$("#botBody").addEventListener("click", () => (bot.classList.contains("chat-open") ? closeChat() : openChat()));
chatClose.addEventListener("click", closeChat);
chatForm.addEventListener("submit", (e) => { e.preventDefault(); sendQuery(chatInput.value); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && bot.classList.contains("chat-open")) closeChat(); });
