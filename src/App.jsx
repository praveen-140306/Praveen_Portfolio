import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Sparkles, Code2, BrainCircuit, Database, Terminal, ExternalLink,
  MessageCircle, Send, Bot, GraduationCap, Cpu, Globe2, RefreshCw,
  Star, GitFork, FolderGit2, Search, MapPin, Calendar
} from "lucide-react";
import {
  AuroraInteractiveDeck,
  BentoCard,
  ScrollProgress
} from "./components/InteractiveVisuals";

const GITHUB_USER = "praveen-140306";
const GITHUB_CACHE_KEY = "praveen_github_repos_v1";
const SCHEME_RECOMMENDATION_LIVE = "https://government-scheme-recommendation-three.vercel.app/";

const PROFILE = {
  name: "Praveen",
  role: "AI Engineer + Software Developer",
  college: "Bannari Amman Institute of Technology",
  degree: "B.Tech — Artificial Intelligence & Data Science",
  graduation: "2023 — 2027",
  email: "praveenarjunan77@gmail.com",
  github: `https://github.com/${GITHUB_USER}`,
  linkedin: "https://www.linkedin.com/in/praveen1403/",
  intro:
    "I build intelligent applications that turn real-world problems into useful, practical products. I enjoy working across machine learning, generative AI, and full-stack development."
};

// Verified repositories from github.com/praveen-140306 + featured live deployment
const VERIFIED_GITHUB_PROJECTS = [
  {
    id: "repo-ai-native-linux-guardian",
    repoName: "ai-native-linux-guardian",
    title: "AI Native Linux Guardian",
    type: "AI SYSTEMS · LINUX RUNTIME",
    description:
      "AI-powered Linux runtime intelligence platform for anomaly detection, security analysis, resource optimization, and intelligent process management.",
    stack: ["Python", "AI Systems", "Linux", "Anomaly Detection"],
    accent: "cyan",
    icon: Terminal,
    github: `https://github.com/${GITHUB_USER}/ai-native-linux-guardian`,
    live: "",
    stars: 0,
    forks: 0,
    language: "Python"
  },
  {
    id: "repo-ai-placeprep",
    repoName: "Ai-placeprep",
    title: "AI Placement Preparation",
    type: "GENERATIVE AI · TYPESCRIPT",
    description:
      "AI-driven placement and interview preparation platform designed to help students practice technical interviews and prepare efficiently.",
    stack: ["TypeScript", "AI", "Full-Stack"],
    accent: "indigo",
    icon: BrainCircuit,
    github: `https://github.com/${GITHUB_USER}/Ai-placeprep`,
    live: "",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  },
  {
    id: "featured-scheme-recommendation",
    repoName: "farmer-scheme-recommendation",
    title: "Farmer Scheme Recommendation",
    type: "MACHINE LEARNING · SOCIAL IMPACT",
    description:
      "An ML-based recommender that helps farmers discover relevant Central and Tamil Nadu government schemes using farmer details and eligibility criteria.",
    stack: ["Python", "Random Forest", "Machine Learning"],
    accent: "emerald",
    icon: Sparkles,
    github: `https://github.com/${GITHUB_USER}`,
    live: SCHEME_RECOMMENDATION_LIVE,
    stars: 0,
    forks: 0,
    language: "Python"
  },
  {
    id: "repo-campus-suggestion-box",
    repoName: "Campus_suggestion_box",
    title: "Campus Suggestion Box",
    type: "FULL-STACK · WEB APP",
    description:
      "A campus feedback platform that supports student submissions, authentication, and administrative management.",
    stack: ["TypeScript", "React", "Node.js", "MongoDB"],
    accent: "emerald",
    icon: Globe2,
    github: `https://github.com/${GITHUB_USER}/Campus_suggestion_box`,
    live: "https://campus-box.vercel.app/",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  },
  {
    id: "repo-ai-healthcare-assistant",
    repoName: "AI-Healthcare-Assistant",
    title: "AI Healthcare Assistant",
    type: "GENERATIVE AI · HEALTHCARE",
    description:
      "An AI-powered medical chatbot built to answer healthcare queries and assist users with accessible symptom and wellness guidance.",
    stack: ["TypeScript", "AI Chatbot", "Healthcare"],
    accent: "cyan",
    icon: Cpu,
    github: `https://github.com/${GITHUB_USER}/AI-Healthcare-Assistant`,
    live: "",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  },
  {
    id: "repo-cyper-ai",
    repoName: "cyper_ai",
    title: "Cyper AI",
    type: "AI APPLICATION · TYPESCRIPT",
    description:
      "An interactive AI web application exploring intelligent workflows and modern TypeScript architecture.",
    stack: ["TypeScript", "AI", "Web App"],
    accent: "indigo",
    icon: Sparkles,
    github: `https://github.com/${GITHUB_USER}/cyper_ai`,
    live: "",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  },
  {
    id: "repo-campus-box",
    repoName: "CampusBox",
    title: "CampusBox",
    type: "WEB PLATFORM · TYPESCRIPT",
    description:
      "CampusBox web application for campus engagement, student feedback workflows, and clean digital collaboration.",
    stack: ["TypeScript", "React", "UI"],
    accent: "amber",
    icon: Globe2,
    github: `https://github.com/${GITHUB_USER}/CampusBox`,
    live: "https://campus-box.vercel.app/",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  },
  {
    id: "repo-campus-suggestion-box-backend",
    repoName: "Campus_suggestion_box_backend",
    title: "Campus Suggestion Box Backend",
    type: "BACKEND API · JAVASCRIPT",
    description:
      "RESTful backend service powering authentication, submission workflows, and administrative APIs for Campus Suggestion Box.",
    stack: ["JavaScript", "Node.js", "Express", "REST API"],
    accent: "amber",
    icon: Code2,
    github: `https://github.com/${GITHUB_USER}/Campus_suggestion_box_backend`,
    live: "",
    stars: 0,
    forks: 0,
    language: "JavaScript"
  },
  {
    id: "repo-stories-by-tj",
    repoName: "Stories-by-tj",
    title: "Stories By TJ",
    type: "CLIENT BUILD · TYPESCRIPT",
    description:
      "Custom client showcase website built with modern TypeScript, responsive layouts, and polished visual storytelling.",
    stack: ["TypeScript", "React", "Client Project"],
    accent: "cyan",
    icon: Globe2,
    github: `https://github.com/${GITHUB_USER}/Stories-by-tj`,
    live: "",
    stars: 0,
    forks: 0,
    language: "TypeScript"
  }
];

const CURATED_OVERRIDES = [
  {
    match: ["linux-guardian", "linux"],
    title: "AI Native Linux Guardian",
    type: "AI SYSTEMS · LINUX RUNTIME",
    accent: "cyan",
    icon: Terminal,
    stack: ["Python", "AI Systems", "Linux", "Anomaly Detection"]
  },
  {
    match: ["placeprep"],
    title: "AI Placement Preparation",
    type: "GENERATIVE AI · TYPESCRIPT",
    description:
      "AI-driven placement and interview preparation platform designed to help students practice technical interviews and prepare efficiently.",
    accent: "indigo",
    icon: BrainCircuit
  },
  {
    match: ["farmer", "scheme", "government"],
    title: "Farmer Scheme Recommendation",
    type: "MACHINE LEARNING · SOCIAL IMPACT",
    description:
      "An ML-based recommender that helps farmers discover relevant Central and Tamil Nadu government schemes using farmer details and eligibility criteria.",
    stack: ["Python", "Random Forest", "Machine Learning"],
    live: SCHEME_RECOMMENDATION_LIVE,
    accent: "emerald",
    icon: Sparkles
  },
  {
    match: ["campus_suggestion_box_backend"],
    title: "Campus Suggestion Box Backend",
    type: "BACKEND API · JAVASCRIPT",
    description:
      "RESTful backend service powering authentication, submission workflows, and administrative APIs for Campus Suggestion Box.",
    stack: ["JavaScript", "Node.js", "Express", "REST API"],
    accent: "amber",
    icon: Code2
  },
  {
    match: ["campus_suggestion_box"],
    title: "Campus Suggestion Box",
    type: "FULL-STACK · WEB APP",
    description:
      "A campus feedback platform that supports student submissions, authentication, and administrative management.",
    stack: ["TypeScript", "React", "Node.js", "MongoDB"],
    live: "https://campus-box.vercel.app/",
    accent: "emerald",
    icon: Globe2
  },
  {
    match: ["campusbox"],
    title: "CampusBox",
    type: "WEB PLATFORM · TYPESCRIPT",
    description:
      "CampusBox web application for campus engagement, student feedback workflows, and clean digital collaboration.",
    live: "https://campus-box.vercel.app/",
    accent: "amber",
    icon: Globe2
  },
  {
    match: ["healthcare"],
    title: "AI Healthcare Assistant",
    type: "GENERATIVE AI · HEALTHCARE",
    description:
      "An AI-powered medical chatbot built to answer healthcare queries and assist users with accessible symptom and wellness guidance.",
    accent: "cyan",
    icon: Cpu
  },
  {
    match: ["cyper"],
    title: "Cyper AI",
    type: "AI APPLICATION · TYPESCRIPT",
    description:
      "An interactive AI web application exploring intelligent workflows and modern TypeScript architecture.",
    accent: "indigo",
    icon: Sparkles
  },
  {
    match: ["stories-by-tj"],
    title: "Stories By TJ",
    type: "CLIENT BUILD · TYPESCRIPT",
    description:
      "Custom client showcase website built with modern TypeScript, responsive layouts, and polished visual storytelling.",
    accent: "cyan",
    icon: Globe2
  }
];

const ACCENTS = ["cyan", "indigo", "emerald", "amber"];
const ICONS = [BrainCircuit, Globe2, Code2, Cpu, Sparkles, Terminal];

function formatRepoTitle(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatUpdatedDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric"
    });
  } catch {
    return "";
  }
}

function mapRepoToProject(repo, index) {
  const lowerName = repo.name.toLowerCase();
  const override = CURATED_OVERRIDES.find((o) =>
    o.match.some((kw) => lowerName.includes(kw))
  );

  const topics = Array.isArray(repo.topics) ? repo.topics : [];
  const baseStack = [
    ...(repo.language ? [repo.language] : []),
    ...topics.slice(0, 4)
  ];
  const stack = override?.stack?.length
    ? override.stack
    : baseStack.length
      ? Array.from(new Set(baseStack))
      : ["GitHub", "Open Source"];

  const rawDesc = (repo.description || "").trim();
  const isRedundantDesc = rawDesc.toLowerCase() === lowerName;

  return {
    id: repo.id,
    repoName: repo.name,
    title: override?.title || formatRepoTitle(repo.name),
    type:
      override?.type ||
      `${(repo.language || "SOFTWARE").toUpperCase()} · GITHUB REPO`,
    description:
      (!isRedundantDesc && rawDesc) ||
      override?.description ||
      "Public repository from Praveen's GitHub portfolio — source code, experiments, and implementation.",
    stack,
    accent: override?.accent || ACCENTS[index % ACCENTS.length],
    icon: override?.icon || ICONS[index % ICONS.length],
    github: repo.html_url,
    live: override?.live || repo.homepage || "",
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    language: repo.language || "Other",
    updatedAt: formatUpdatedDate(repo.updated_at),
    isFork: Boolean(repo.fork)
  };
}

function mergeWithFeatured(mappedRepos) {
  const hasSchemeRepo = mappedRepos.some((r) =>
    r.repoName.toLowerCase().includes("scheme")
  );
  if (hasSchemeRepo) return mappedRepos;
  const schemeProject = VERIFIED_GITHUB_PROJECTS.find((p) =>
    p.repoName.includes("scheme")
  );
  return schemeProject ? [mappedRepos[0], schemeProject, ...mappedRepos.slice(1)].filter(Boolean) : mappedRepos;
}

const skills = [
  { title: "Programming", icon: Code2, accent: "cyan", items: ["Java", "Python", "C"] },
  { title: "AI & Machine Learning", icon: BrainCircuit, accent: "indigo", items: ["Machine Learning", "CNN", "TensorFlow", "RAG", "LLM APIs", "Prompt Engineering"] },
  { title: "Development", icon: Terminal, accent: "emerald", items: ["React", "Node.js", "FastAPI", "Django", "REST APIs"] },
  { title: "Data & Tools", icon: Database, accent: "amber", items: ["MySQL", "PostgreSQL", "MongoDB", "Git", "ChromaDB", "FAISS"] }
];

function BrandMark() {
  return (
    <a className="brand" href="#home">
      <span>Praveen&apos;s</span>{" "}
      <span className="brand-portfolio">Portfolio</span>
      <span className="brand-dot">.</span>
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Toolkit", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <header className="nav-wrap">
      <nav className="nav shell">
        <BrandMark />
        <div className="nav-pill-links">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">
          Let&apos;s talk <ArrowUpRight size={17} />
        </a>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="mobile-menu">
          {links.map(([label, href]) => (
            <a onClick={() => setOpen(false)} key={label} href={href}>
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero shell">
      <div className="hero-bento-top">
        <BentoCard className="hero-main-card">
          <div className="eyebrow">
            <span className="pulse" /> OPEN TO OPPORTUNITIES
          </div>
          <p className="hero-kicker">PRAVEEN&apos;S PORTFOLIO · AI ENGINEER &amp; DEVELOPER</p>
          <h1>
            Crafting <span className="gradient-text">intelligent</span>
            <br />
            software <em>systems.</em>
          </h1>
          <p className="hero-desc">
            I design and ship thoughtful products across machine learning, generative AI, and modern full-stack engineering.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="#projects">
              Explore GitHub projects <ArrowUpRight size={18} />
            </a>
            <a className="btn-ghost" href="/resume.pdf" download>
              <Download size={18} /> Download resume
            </a>
            <a className="btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
          </div>
        </BentoCard>

        <AuroraInteractiveDeck />
      </div>

      <div className="hero-bento-stats">
        <BentoCard className="stat-tile">
          <span className="meta-label"><MapPin size={13} /> LOCATION</span>
          <b>Tamil Nadu, India</b>
        </BentoCard>
        <BentoCard className="stat-tile">
          <span className="meta-label"><GraduationCap size={13} /> DEGREE</span>
          <b>B.Tech AI &amp; Data Science</b>
        </BentoCard>
        <BentoCard className="stat-tile">
          <span className="meta-label"><Calendar size={13} /> BATCH</span>
          <b>2023 — 2027</b>
        </BentoCard>
      </div>

      <a href="#about" className="scroll-cue">
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}

function SectionHeading({ index, label, title, subtitle }) {
  return (
    <div className="section-heading">
      <div className="section-index">
        <span>{index}</span> / {label}
      </div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section shell reveal">
      <SectionHeading
        index="01"
        label="ABOUT"
        title={
          <>
            Curiosity turned into <span className="gradient-text"><em>creation.</em></span>
          </>
        }
        subtitle="Building grounded AI tools and dependable software experiences."
      />
      <div className="about-bento">
        <BentoCard className="about-story-card">
          <p className="large-copy">
            I&apos;m a final-year Artificial Intelligence &amp; Data Science student who loves turning ideas into working technology.
          </p>
          <p className="body-copy">{PROFILE.intro}</p>
          <p className="body-copy">
            My interests span retrieval-augmented generation, applied machine learning, and clean web &amp; mobile interfaces.
          </p>
          <div className="traits">
            <span>CURIOUS</span>
            <span>ADAPTABLE</span>
            <span>DETERMINED</span>
            <span>BUILDER MINDSET</span>
          </div>
        </BentoCard>

        <div className="about-side-stack">
          <BentoCard className="education-card">
            <div className="card-icon">
              <GraduationCap size={22} />
            </div>
            <span className="mini-label">EDUCATION</span>
            <h3>{PROFILE.college}</h3>
            <p>{PROFILE.degree}</p>
            <div className="education-foot">
              <span>{PROFILE.graduation}</span>
              <span className="status-dot" /> Final year
            </div>
          </BentoCard>

          <BentoCard className="timeline-card">
            <span className="mini-label">JOURNEY</span>
            <div className="timeline-list">
              <div><b>2023</b><span>Started B.Tech in AI &amp; Data Science</span></div>
              <div><b>2025</b><span>Built ML, CNN &amp; MERN applications</span></div>
              <div><b>2026+</b><span>Shipping RAG platforms &amp; live products</span></div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section shell reveal">
      <SectionHeading
        index="02"
        label="TOOLKIT"
        title={
          <>
            Stack &amp; engineering <span className="gradient-text"><em>toolkit.</em></span>
          </>
        }
        subtitle="Technologies I reach for when building AI systems and full-stack apps."
      />
      <div className="skills-grid">
        {skills.map((group, i) => {
          const Icon = group.icon;
          return (
            <BentoCard className={`skill-card accent-${group.accent}`} key={group.title}>
              <div className="skill-top">
                <span>0{i + 1}</span>
                <div className="skill-icon-badge"><Icon size={20} /></div>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, featured = false }) {
  const Icon = project.icon;
  const number = String(index + 1).padStart(2, "0");

  return (
    <BentoCard
      as="article"
      className={`project-card accent-${project.accent} ${featured ? "project-featured" : ""}`}
    >
      <div className="project-top">
        <div className="project-top-meta">
          <span className="project-number">
            {featured ? "FEATURED REPOSITORY · " : ""}
            {number} — {project.repoName}
          </span>
          {project.updatedAt && <span className="project-updated">Updated {project.updatedAt}</span>}
        </div>
        <div className="project-icon">
          <Icon size={24} />
        </div>
      </div>

      <div className="project-content">
        <span className="project-type">{project.type}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <div className="project-stack">
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer">
          <Github size={16} /> View repo <ArrowUpRight size={15} />
        </a>
        {project.live && (
          <a className="live-link" href={project.live} target="_blank" rel="noreferrer">
            Live demo <ExternalLink size={15} />
          </a>
        )}
        <div className="project-stats" aria-label="Repository stats">
          <span><Star size={13} /> {project.stars}</span>
          <span><GitFork size={13} /> {project.forks}</span>
        </div>
      </div>
    </BentoCard>
  );
}

function Projects({ projects, loading, liveSynced, onReload }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const languages = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      if (p.language && p.language !== "Other") {
        counts.set(p.language, (counts.get(p.language) || 0) + 1);
      }
    });
    return ["All", ...Array.from(counts.keys()).slice(0, 6)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const langMatch = activeFilter === "All" || p.language === activeFilter;
      if (!langMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, activeFilter, query]);

  return (
    <section id="projects" className="section shell reveal">
      <div className="projects-head">
        <SectionHeading
          index="03"
          label="GITHUB PORTFOLIO"
          title={
            <>
              Live builds from <span className="gradient-text"><em>GitHub.</em></span>
            </>
          }
          subtitle="Showcasing repositories from @praveen-140306 with live demos, stacks, and repo metrics."
        />
        <div className="github-sync-bar">
          <span className="sync-pill">
            <FolderGit2 size={15} />
            {loading
              ? "Syncing GitHub…"
              : `${projects.length} GitHub projects${liveSynced ? " · Live" : ""}`}
          </span>
          <button
            type="button"
            className="btn-ghost btn-sync"
            onClick={onReload}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? "spin" : ""} />
            {loading ? "Syncing…" : "Refresh GitHub"}
          </button>
          <a
            className="btn-ghost btn-sync"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> Profile <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="projects-controls">
        {languages.length > 1 && (
          <div className="filter-bar" role="tablist" aria-label="Filter GitHub projects by language">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={activeFilter === lang}
                className={`filter-pill ${activeFilter === lang ? "is-active" : ""}`}
                onClick={() => setActiveFilter(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        )}
        <div className="repo-search">
          <Search size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repositories or stack…"
            aria-label="Search GitHub projects"
          />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="repo-state">No repositories matched &ldquo;{query}&rdquo;.</div>
      ) : (
        <div className="projects-bento-grid">
          {filteredProjects.map((p, idx) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={idx}
              featured={idx === 0 && activeFilter === "All" && !query}
            />
          ))}
        </div>
      )}
    </section>
  );
}

const staticQa = [
  {
    keys: ["who", "about", "praveen", "introduce"],
    answer:
      "I'm Praveen, a final-year B.Tech Artificial Intelligence & Data Science student at Bannari Amman Institute of Technology (2023–2027). I'm interested in AI engineering and software development."
  },
  {
    keys: ["skill", "technology", "tech stack", "programming"],
    answer:
      "My toolkit includes Java, Python, C, machine learning, CNNs, TensorFlow, RAG, LLM APIs, React, Node.js, FastAPI, Django, SQL, PostgreSQL, MongoDB, and Git."
  },
  {
    keys: ["farmer", "scheme", "government"],
    answer:
      `The Farmer Scheme Recommendation project uses a Random Forest model to rank Central and Tamil Nadu government schemes. Live demo: ${SCHEME_RECOMMENDATION_LIVE}`
  },
  {
    keys: ["linux", "guardian"],
    answer:
      "AI Native Linux Guardian is an AI-powered Linux runtime intelligence platform for anomaly detection, security analysis, resource optimization, and intelligent process management."
  },
  {
    keys: ["education", "college", "degree"],
    answer:
      "I'm pursuing a B.Tech in Artificial Intelligence & Data Science at Bannari Amman Institute of Technology, for the 2023–2027 batch."
  },
  {
    keys: ["github", "source", "repo"],
    answer:
      "All public repositories from github.com/praveen-140306 are displayed in the Projects section above."
  },
  {
    keys: ["contact", "email", "hire"],
    answer:
      "You can reach Praveen directly at praveenarjunan77@gmail.com or via the Contact section below."
  }
];

function PortfolioChatbot({ projects }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hey! Welcome to Praveen's Portfolio assistant. Ask me about his GitHub projects, skills, or education."
    }
  ]);
  const [value, setValue] = useState("");
  const endRef = useRef(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, open]);

  function send(e) {
    e?.preventDefault();
    const q = value.trim();
    if (!q) return;
    const lower = q.toLowerCase();

    let answer;
    if (["project", "work", "built", "portfolio"].some((k) => lower.includes(k))) {
      const names = projects.slice(0, 6).map((p) => p.title).join(", ");
      answer = names
        ? `Praveen's portfolio showcases his GitHub projects, including: ${names}.`
        : "Praveen's projects span generative AI, machine learning, and full-stack development.";
    } else {
      const found = staticQa.find((item) => item.keys.some((k) => lower.includes(k)));
      answer =
        found?.answer ||
        "I can help with questions about Praveen's background, education, skills, or GitHub projects. Try asking: “Tell me about his projects.”";
    }

    setMessages((m) => [...m, { from: "user", text: q }, { from: "bot", text: answer }]);
    setValue("");
  }

  return (
    <>
      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-avatar">
              <Bot size={20} />
            </div>
            <div>
              <b>Praveen&apos;s AI Assistant</b>
              <span>
                <i /> Online · Portfolio knowledge
              </span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div className={`chat-bubble ${m.from}`} key={i}>
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form className="chat-form" onSubmit={send}>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask about my GitHub projects…"
            />
            <button aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
          <div className="chat-note">Answers use portfolio &amp; GitHub data.</div>
        </div>
      )}
      <button
        className="chat-launch"
        onClick={() => setOpen(!open)}
        aria-label="Open portfolio assistant"
      >
        {open ? (
          <X />
        ) : (
          <>
            <MessageCircle size={20} />
            <span>Ask my AI</span>
            <Sparkles size={16} />
          </>
        )}
      </button>
    </>
  );
}

function Contact() {
  return (
    <section id="contact" className="section shell contact-section reveal">
      <BentoCard className="contact-panel">
        <div className="contact-copy">
          <div className="section-index">
            <span>04</span> / GET IN TOUCH
          </div>
          <h2>
            Have an idea?
            <br />
            <span className="gradient-text">
              Let&apos;s <em>build it.</em>
            </span>
          </h2>
          <p>
            Open to AI engineering, machine learning, and full-stack software opportunities where I can learn and ship impactful products.
          </p>
        </div>
        <div className="contact-actions">
          <a
            className="btn-primary"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Let's connect")}`}
            target="_blank"
            rel="noreferrer"
          >
            Say hello <Mail size={18} />
          </a>
          <div className="contact-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={20} /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} /> LinkedIn
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Email ${PROFILE.email} via Gmail`}
            >
              <Mail size={20} /> {PROFILE.email}
            </a>
          </div>
        </div>
      </BentoCard>
      <footer>
        <BrandMark />
        <span>PRAVEEN&apos;S PORTFOLIO · 2026</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </section>
  );
}

function getInitialProjects() {
  try {
    const cached = localStorage.getItem(GITHUB_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return mergeWithFeatured(parsed.map((repo, idx) => mapRepoToProject(repo, idx)));
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return VERIFIED_GITHUB_PROJECTS;
}

export default function App() {
  const [projects, setProjects] = useState(getInitialProjects);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [liveSynced, setLiveSynced] = useState(false);

  const loadGithubProjects = useCallback(async () => {
    setLoadingRepos(true);
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`,
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      );
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      const data = await response.json();
      const nonForks = data.filter((r) => !r.fork);
      const sourceRepos = nonForks.length > 0 ? nonForks : data;
      if (sourceRepos.length > 0) {
        try {
          localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(sourceRepos));
        } catch {
          // Ignore storage quota errors
        }
        const mapped = sourceRepos.map((repo, idx) => mapRepoToProject(repo, idx));
        setProjects(mergeWithFeatured(mapped));
        setLiveSynced(true);
      }
    } catch {
      // Keep cached or verified GitHub repository catalog visible even when rate-limited
      setLiveSynced(false);
    } finally {
      setLoadingRepos(false);
    }
  }, []);

  useEffect(() => {
    loadGithubProjects();
  }, [loadGithubProjects]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgress />
      <div className="aurora-glow glow-one" />
      <div className="aurora-glow glow-two" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects
          projects={projects}
          loading={loadingRepos}
          liveSynced={liveSynced}
          onReload={loadGithubProjects}
        />
        <Contact />
      </main>
      <PortfolioChatbot projects={projects} />
    </div>
  );
}
