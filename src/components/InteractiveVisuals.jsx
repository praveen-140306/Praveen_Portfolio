import React, { useEffect, useRef, useState } from "react";
import { BrainCircuit, Code2, Layers, Sparkles, Terminal } from "lucide-react";

/**
 * Top scroll progress bar synced to page scroll percentage.
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
}

/**
 * Frosted glass card wrapper with subtle pointer-reactive sheen.
 */
export function BentoCard({ as: Component = "div", className = "", children, ...rest }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--card-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--card-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      className={`bento-card ${className}`}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </Component>
  );
}

const FOCUS_MODES = [
  {
    id: "ai",
    label: "Generative AI & RAG",
    tag: "LLM SYSTEMS",
    metric: "LangChain · Gemini · ChromaDB",
    summary: "Designing grounded retrieval pipelines, resume-aware interview engines, and intelligent assistants.",
    icon: BrainCircuit,
    color: "#22d3ee"
  },
  {
    id: "ml",
    label: "Machine & Deep Learning",
    tag: "PREDICTIVE MODELS",
    metric: "TensorFlow · CNN · Random Forest",
    summary: "Training medical MRI classifiers and eligibility recommendation models for real-world impact.",
    icon: Sparkles,
    color: "#a78bfa"
  },
  {
    id: "fs",
    label: "Full-Stack Engineering",
    tag: "WEB + MOBILE",
    metric: "React · FastAPI · Node · Django",
    summary: "Shipping fast, responsive products backed by clean REST APIs and relational/NoSQL databases.",
    icon: Code2,
    color: "#34d399"
  }
];

/**
 * Interactive Aurora Flow Canvas + Focus Deck widget for the Hero Bento layout.
 */
export function AuroraInteractiveDeck() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const rippleRef = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const cols = 16;
    const rows = 10;
    let t = 0;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!reducedMotion) t += 0.022;

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      // Expanding click ripples
      rippleRef.current = rippleRef.current.filter((r) => r.alpha > 0.02);
      for (const r of rippleRef.current) {
        r.radius += 4.8;
        r.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Draw flowing aurora wave ribbons
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.34 + w * 0.16);
        for (let x = 0; x <= width; x += 12) {
          const wave =
            Math.sin(x * 0.012 + t + w * 1.4) * 20 +
            Math.cos(x * 0.021 - t * 0.8 + w) * 10;
          const dist = pointerRef.current.active
            ? Math.max(0, 1 - Math.hypot(x - px, baseY - py) / 170)
            : 0;
          const pull = dist * (py - baseY) * 0.35;
          const y = baseY + wave + pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const colors = [
          "rgba(34, 211, 238, 0.35)",
          "rgba(129, 140, 248, 0.30)",
          "rgba(52, 211, 153, 0.25)"
        ];
        ctx.strokeStyle = colors[w];
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Subtle interactive dot matrix
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const gx = (i / cols) * width;
          const gy = (j / rows) * height;
          const d = pointerRef.current.active ? Math.hypot(gx - px, gy - py) : 999;
          const boost = d < 120 ? (1 - d / 120) : 0;
          const radius = 1.1 + boost * 2.2;
          const alpha = 0.14 + boost * 0.65;
          ctx.beginPath();
          ctx.arc(gx, gy, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(148, 163, 184, ${alpha.toFixed(2)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const current = FOCUS_MODES[activeIdx];
  const Icon = current.icon;

  const handleMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true
    };
  };

  const handleLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
  };

  const handleClick = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      rippleRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 10,
        alpha: 0.85
      });
    }
  };

  return (
    <div
      ref={stageRef}
      className="aurora-deck"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={handleClick}
    >
      <canvas ref={canvasRef} className="aurora-canvas" aria-hidden="true" />
      <div className="aurora-deck-inner">
        <div className="deck-top">
          <span className="deck-pill">
            <Terminal size={13} /> INTERACTIVE STUDIO
          </span>
          <div className="deck-tabs" role="tablist" aria-label="Engineering focus areas">
            {FOCUS_MODES.map((mode, idx) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`deck-tab ${activeIdx === idx ? "is-active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="deck-body">
          <div className="deck-icon" style={{ color: current.color }}>
            <Icon size={28} strokeWidth={1.6} />
          </div>
          <span className="deck-tag">{current.tag}</span>
          <h3>{current.label}</h3>
          <p>{current.summary}</p>
        </div>

        <div className="deck-footer">
          <span className="deck-metric">
            <Layers size={14} /> {current.metric}
          </span>
          <span className="deck-hint">CLICK WAVE · SWITCH FOCUS</span>
        </div>
      </div>
    </div>
  );
}
