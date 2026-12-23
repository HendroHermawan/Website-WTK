"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
  type MotionValue,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Pause,
  Play,
  Plus,
  Minus,
  Send,
  Film,
  Layers,
  Camera,
  Globe,
  Boxes,
  Volume2,
  VolumeX,
  Menu,
  X,
} from "lucide-react";
import type { LocalCmsStore } from "@/lib/cms/local-store";
import { ClientLogoMarquee } from "@/components/ui/ClientLogoMarquee";

type Lang = "id" | "en";

const ACCENT = "#D9381E"; // Timur Vermilion — inspired by WTK emblem & sunrise identity

const SERVICE_LOCALE_ID = [
  {
    sublabel: "PILAR 01 — MEREK & IDENTITAS",
    title: "Merek & Identitas",
    summary:
      "Membangun kehadiran merek yang strategis dan bertahan lama—mencakup strategi merek, identitas visual, panduan merek, rebranding, hingga identitas korporasi.",
    deliverables: [
      "Strategi Merek",
      "Identitas Visual",
      "Panduan Merek",
      "Rebranding",
      "Identitas Korporasi",
    ],
  },
  {
    sublabel: "PILAR 02 — KONTEN & PRODUKSI",
    title: "Konten & Produksi",
    summary:
      "Narasi visual sinematik yang kuat dan memikat—memproduksi film komersial & korporasi, produksi video, motion graphics, dokumenter, serta digital storytelling.",
    deliverables: [
      "Film Komersial & Korporasi",
      "Produksi Video",
      "Motion Graphics",
      "Dokumenter",
      "Digital Storytelling",
    ],
  },
  {
    sublabel: "PILAR 03 — KOMUNIKASI KORPORASI & KEBERLANJUTAN",
    title: "Komunikasi Korporasi & Keberlanjutan",
    summary:
      "Mengomunikasikan dampak korporasi dan keberlanjutan melalui laporan keberlanjutan (ESG), laporan tahunan, komunikasi korporasi, serta desain editorial berdampak.",
    deliverables: [
      "Laporan Keberlanjutan (ESG)",
      "Laporan Tahunan",
      "Komunikasi Korporasi",
      "Desain Editorial & Dampak",
      "Infografis & Presentasi Eksekutif",
    ],
  },
  {
    sublabel: "PILAR 04 — DESAIN RUANG & PENGALAMAN",
    title: "Desain Ruang & Pengalaman",
    summary:
      "Ruang fisik imersif yang menghubungkan merek dengan audiens—merancang booth pameran, ruang pengalaman, aktivasi merek, dan lingkungan spasial.",
    deliverables: [
      "Booth Pameran",
      "Ruang Pengalaman",
      "Aktivasi Merek",
      "Lingkungan Spasial",
      "Signage Arsitektural & 3D",
    ],
  },
] as const;

const SERVICE_SUBLABELS_EN = [
  "PILLAR 01 — BUILDING LASTING, STRATEGIC BRAND PRESENCE",
  "PILLAR 02 — CINEMATIC AND ENGAGING VISUAL NARRATIVES",
  "PILLAR 03 — COMMUNICATING CORPORATE IMPACT AND SUSTAINABILITY",
  "PILLAR 04 — IMMERSIVE PHYSICAL SPACES THAT CONNECT BRANDS TO PEOPLE",
] as const;

function translateCategory(cat: string, isId: boolean): string {
  if (cat === "ALL") return isId ? "SEMUA" : "ALL";
  if (!isId) return cat;
  const map: Record<string, string> = {
    "Brand Identity": "Identitas Merek",
    "Brand & Identity": "Identitas Merek",
    "Branding & Identity": "Branding & Identitas",
    "Branding & Graphic Design": "Branding & Desain Grafis",
    "Photography": "Fotografi",
    "Videography": "Videografi",
    "Photography & Film": "Fotografi & Film",
    "Film & Photography": "Film & Fotografi",
    "Corporate Communication": "Komunikasi Korporasi",
    "Corporate & Editorial": "Korporasi & Editorial",
    "Editorial & Publication": "Editorial & Publikasi",
    "Digital Campaign": "Kampanye Digital",
    "Digital Content": "Konten Digital",
    "Digital & Social Media": "Digital & Media Sosial",
    "Exhibition & Event": "Pameran & Acara",
    "Event & Spatial": "Acara & Tata Ruang",
    "Spatial & Signage": "Tata Ruang & Signage",
    "Advertising & Commercial": "Iklan & Komersial",
  };
  return map[cat] || cat;
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

function KineticLine({
  text,
  index,
  progress,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * 0.24;
  const end = Math.min(1, start + 0.38);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [18, 0]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="font-[family-name:var(--font-display)] text-3xl font-bold uppercase leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
    >
      {text}
    </motion.p>
  );
}

function WtkInteractiveFigureMedallion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hopTick, setHopTick] = useState(0);
  const [tappedActive, setTappedActive] = useState(false);

  // Normalized mouse vector relative to medallion center (-1..1)
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);

  // Body follows with athletic, slightly weighted spring
  const bodyX = useSpring(useTransform(targetX, [-1, 1], [-12, 12]), {
    stiffness: 150,
    damping: 18,
  });
  const bodyY = useSpring(useTransform(targetY, [-1, 1], [-9, 9]), {
    stiffness: 150,
    damping: 18,
  });
  const bodyRotateZ = useSpring(useTransform(targetX, [-1, 1], [-14, 14]), {
    stiffness: 160,
    damping: 16,
  });
  const bodyRotateY = useSpring(useTransform(targetX, [-1, 1], [-22, 22]), {
    stiffness: 140,
    damping: 18,
  });
  const bodyRotateX = useSpring(useTransform(targetY, [-1, 1], [16, -16]), {
    stiffness: 140,
    damping: 18,
  });

  // Head leads eagerly toward the cursor (classic character follow-through!)
  const headX = useSpring(useTransform(targetX, [-1, 1], [-19, 19]), {
    stiffness: 230,
    damping: 16,
  });
  const headY = useSpring(useTransform(targetY, [-1, 1], [-14, 14]), {
    stiffness: 230,
    damping: 16,
  });
  const headRotateZ = useSpring(useTransform(targetX, [-1, 1], [-20, 20]), {
    stiffness: 210,
    damping: 15,
  });

  // Ground shadow shifts slightly for 3D floating depth
  const shadowX = useSpring(useTransform(targetX, [-1, 1], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const radius = Math.max(window.innerWidth * 0.32, 260);
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / radius));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / radius));
      targetX.set(nx);
      targetY.set(ny);
    };

    const onMouseLeave = () => {
      targetX.set(0);
      targetY.set(0);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [targetX, targetY]);

  return (
    <div
      ref={containerRef}
      onClick={() => {
        setTappedActive((v) => !v);
        setHopTick((n) => n + 1);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setTappedActive((v) => !v);
          setHopTick((n) => n + 1);
        }
      }}
      title="PT Warna Timur Kreasindo — Interactive Logogram"
      className="group relative flex h-64 w-64 cursor-pointer select-none items-center justify-center sm:h-72 sm:w-72"
      style={{ perspective: 700 }}
    >
      {/* Subtle Outer Dashed Halo Ring (Luminous white for sunrise backdrop) */}
      <motion.svg
        viewBox="0 0 240 240"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="120"
          cy="120"
          r="102"
          fill="none"
          stroke="rgba(255,255,255,0.48)"
          strokeWidth="1.2"
          strokeDasharray="4 7"
        />
      </motion.svg>

      {/* Circular Medallion Stage — White by default, blooms into WTK Logo Gradient on Hover (Desktop) or Tap (Mobile) */}
      <div
        className={`relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-white via-[#FAF9F5] to-[#ECEAE2] shadow-[0_18px_45px_rgba(17,17,16,0.14)] transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_24px_60px_rgba(227,38,54,0.32)] sm:h-52 sm:w-52 ${
          tappedActive
            ? "scale-[1.03] shadow-[0_24px_60px_rgba(227,38,54,0.32)]"
            : ""
        }`}
      >
        {/* Full WTK Brand Color Gradient Layer (exact reference diagonal gradient on hover or tap) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out group-hover:opacity-100 ${
            tappedActive ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "linear-gradient(142deg, #1BA7DF 0%, #6D6B99 21%, #E21B3C 43%, #F36F1F 66%, #FBC10D 84%, #F9EB09 100%)",
          }}
        />

        {/* Soft Dynamic Ground Shadow */}
        <motion.div
          aria-hidden="true"
          style={{ x: shadowX }}
          animate={{ scaleX: [0.92, 1.05, 0.92], opacity: [0.22, 0.14, 0.22] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-4 h-3 w-20 rounded-full bg-black/25 blur-md transition-opacity duration-500 group-hover:opacity-30"
        />

        {/* Joyful Click Hop Wrapper */}
        <motion.div
          key={hopTick}
          initial={hopTick > 0 ? { y: 0, scale: 1 } : false}
          animate={
            hopTick > 0
              ? { y: [0, -18, 0], scale: [1, 1.08, 0.96, 1] }
              : undefined
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-36 w-36 sm:h-40 sm:w-40"
        >
          {/* Idle Lively Breathing / Stride Container */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full"
          >
            {/* WTK Figure BODY Layer (turns crisp white on hover) */}
            <motion.div
              style={{
                x: bodyX,
                y: bodyY,
                rotateZ: bodyRotateZ,
                rotateY: bodyRotateY,
                rotateX: bodyRotateX,
                transformOrigin: "50% 62%",
              }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src="/images/wtk/logo/wtk-figure-body.png"
                alt="WTK Logogram Body"
                fill
                priority
                className={`object-contain drop-shadow-[0_6px_12px_rgba(217,56,30,0.16)] transition-all duration-500 group-hover:brightness-0 group-hover:invert group-hover:drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)] ${
                  tappedActive
                    ? "brightness-0 invert drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)]"
                    : ""
                }`}
              />
            </motion.div>

            {/* WTK Figure HEAD Layer (turns crisp white on hover) */}
            <motion.div
              style={{
                x: headX,
                y: headY,
                rotateZ: headRotateZ,
                transformOrigin: "48% 32%",
              }}
              animate={{ y: [0, -2.5, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src="/images/wtk/logo/wtk-figure-head.png"
                alt="WTK Logogram Head"
                fill
                priority
                className={`object-contain drop-shadow-[0_4px_10px_rgba(32,140,210,0.18)] transition-all duration-500 group-hover:brightness-0 group-hover:invert group-hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.22)] ${
                  tappedActive
                    ? "brightness-0 invert drop-shadow-[0_4px_12px_rgba(0,0,0,0.22)]"
                    : ""
                }`}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function EchoCustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 24, mass: 0.45 });

  useEffect(() => {
    // Only enable on fine pointer (mouse/trackpad), never touch devices
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      setHovering(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      {/* Sharp Timur Vermilion Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: ACCENT,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.65 : hovering ? 1.35 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-2 w-2 rounded-full shadow-[0_0_10px_rgba(217,56,30,0.7)]"
      />

      {/* Spring-Trailing Outer Lens Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovering ? 1.55 : 1,
          borderColor: hovering
            ? "rgba(217, 56, 30, 0.85)"
            : "rgba(255, 255, 255, 0.75)",
          backgroundColor: hovering
            ? "rgba(217, 56, 30, 0.10)"
            : "rgba(255, 255, 255, 0.04)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="pointer-events-none fixed top-0 left-0 z-[99] h-9 w-9 rounded-full border mix-blend-difference backdrop-blur-[1px]"
      />
    </>
  );
}

function AtmosphericMistCanvas({
  playing,
  pointerRef,
}: {
  playing: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr * 0.55);
      canvas.height = Math.floor(window.innerHeight * dpr * 0.55);
    };
    resize();
    window.addEventListener("resize", resize);

    // Rich billowing crimson-vermilion & warm amber-gold smoke plumes (Echo Studio intensity)
    const plumes = [
      { bx: 0.18, by: 0.58, r: 0.56, sx: 0.22, sy: 0.14, sp: 0.0085, ph: 0.0, col: "rgba(235, 38, 48, 0.58)" },
      { bx: 0.78, by: 0.34, r: 0.58, sx: 0.24, sy: 0.16, sp: 0.0072, ph: 1.7, col: "rgba(217, 28, 56, 0.52)" },
      { bx: 0.48, by: 0.76, r: 0.52, sx: 0.26, sy: 0.14, sp: 0.0094, ph: 3.1, col: "rgba(255, 92, 42, 0.44)" },
      { bx: 0.14, by: 0.20, r: 0.46, sx: 0.18, sy: 0.18, sp: 0.0078, ph: 4.5, col: "rgba(244, 63, 94, 0.46)" },
      { bx: 0.86, by: 0.70, r: 0.50, sx: 0.20, sy: 0.15, sp: 0.0088, ph: 2.3, col: "rgba(190, 18, 60, 0.50)" },
      { bx: 0.52, by: 0.32, r: 0.42, sx: 0.24, sy: 0.16, sp: 0.0105, ph: 5.2, col: "rgba(255, 168, 64, 0.28)" },
    ];

    // Luminous rising bokeh embers & cinematic light wisps
    const embers = Array.from({ length: 44 }, (_, i) => ({
      x: (i * 0.137) % 1,
      y: (i * 0.271) % 1,
      r: 1.2 + (i % 4) * 0.9,
      vy: 0.00045 + (i % 5) * 0.00018,
      vx: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 4) * 0.00009),
      a: 0.24 + (i % 4) * 0.14,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (playing) {
        t += 1;
      }

      const ptr = pointerRef.current;
      const px = ptr.x * w;
      const py = ptr.y * h;

      ctx.globalCompositeOperation = "screen";

      // Interactive luminous cursor aura in the smoke
      if (ptr.active) {
        const aura = ctx.createRadialGradient(px, py, 0, px, py, Math.max(w, h) * 0.32);
        aura.addColorStop(0, "rgba(255, 110, 80, 0.34)");
        aura.addColorStop(0.45, "rgba(225, 29, 72, 0.14)");
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(w, h) * 0.32, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of plumes) {
        let cx = (p.bx + Math.sin(t * p.sp + p.ph) * p.sx) * w;
        let cy = (p.by + Math.cos(t * p.sp * 0.85 + p.ph) * p.sy) * h;

        // Smoke gently swirls away/around mouse pointer
        if (ptr.active) {
          const dx = cx - px;
          const dy = cy - py;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = Math.max(0, 1 - dist / (w * 0.55));
          cx += (dx / dist) * pull * 42;
          cy += (dy / dist) * pull * 32;
        }

        const rad = p.r * Math.max(w, h) * (0.92 + Math.sin(t * p.sp * 1.4 + p.ph) * 0.11);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, p.col);
        grad.addColorStop(0.5, p.col.replace(/[\d.]+\)$/, "0.16)"));
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luminous drifting light particles
      for (const e of embers) {
        if (playing) {
          e.y -= e.vy;
          e.x += e.vx + Math.sin(t * 0.02 + e.y * 9) * 0.00024;
          if (e.y < -0.05) e.y = 1.05;
          if (e.x < -0.05) e.x = 1.05;
          if (e.x > 1.05) e.x = -0.05;
        }
        ctx.fillStyle = `rgba(255, 228, 206, ${e.a})`;
        ctx.beginPath();
        ctx.arc(e.x * w, e.y * h, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [playing, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95 mix-blend-screen"
    />
  );
}

export function EchoStudioPreviewClient({ store }: { store: LocalCmsStore }) {
  const [lang, setLang] = useState<Lang>("id");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [activeDiscipline, setActiveDiscipline] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [typedPhraseIdx, setTypedPhraseIdx] = useState(0);
  const [typedCharCount, setTypedCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [studioTime, setStudioTime] = useState("—:— WIB");
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Contact form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceChoice, setServiceChoice] = useState(
    store.services[0]?.title || "Brand Identity & Creative Design"
  );
  const [projectBrief, setProjectBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const isId = lang === "id";
  const hp = store.settings.homepage;
  const clients = hp?.clients ?? [];
  const publishedProjects = useMemo(
    () => store.projects.filter((p) => p.status === "published"),
    [store.projects]
  );
  const publishedServices = useMemo(
    () => store.services.filter((s) => s.status === "published"),
    [store.services]
  );

  // Scroll state for floating pill header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Character-by-character typewriter phrases (Echo Studio style)
  const typewriterPhrases = useMemo(
    () =>
      isId
        ? [
            { line1: "KAMI MERANCANG", line2: "IDENTITAS MEREK" },
            { line1: "KAMI MEMPRODUKSI", line2: "FILM & VISUAL" },
            { line1: "KAMI MEMBANGUN", line2: "RUANG & PAMERAN" },
            { line1: "KAMI MEWUJUDKAN", line2: "DAMPAK NYATA" },
          ]
        : [
            { line1: "WE ARCHITECT", line2: "BRAND SYSTEMS" },
            { line1: "WE PRODUCE", line2: "CINEMA & FILM" },
            { line1: "WE ENGINEER", line2: "SPATIAL DESIGN" },
            { line1: "WE DELIVER", line2: "LASTING IMPACT" },
          ],
    [isId]
  );

  useEffect(() => {
    const current = typewriterPhrases[typedPhraseIdx % typewriterPhrases.length];
    const fullText = `${current.line1}\n${current.line2}`;

    let timeoutMs = isDeleting ? 38 : 68;
    if (!isDeleting && typedCharCount === fullText.length) {
      timeoutMs = 1650; // Hold completed phrase
    } else if (isDeleting && typedCharCount === 0) {
      timeoutMs = 280; // Pause before typing next phrase
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedCharCount < fullText.length) {
          setTypedCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (typedCharCount > 0) {
          setTypedCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setTypedPhraseIdx((i) => (i + 1) % typewriterPhrases.length);
        }
      }
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [typedCharCount, isDeleting, typedPhraseIdx, typewriterPhrases]);

  const activeTypewriter = useMemo(() => {
    const current = typewriterPhrases[typedPhraseIdx % typewriterPhrases.length];
    const fullText = `${current.line1}\n${current.line2}`;
    const visible = fullText.slice(0, typedCharCount);
    const [l1 = "", l2 = ""] = visible.split("\n");
    return { l1, l2 };
  }, [typedCharCount, typedPhraseIdx, typewriterPhrases]);

  // Live Bogor / Jakarta WIB Studio Clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setStudioTime(`${fmt} WIB`);
      } catch {
        setStudioTime("09:00 WIB");
      }
    };
    updateClock();
    const t = setInterval(updateClock, 30_000);
    return () => clearInterval(t);
  }, []);

  // Scroll-linked manifesto reveal
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 0.85", "end 0.45"],
  });

  // Scroll-linked dark kinetic statement
  const kineticRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: kineticProgress } = useScroll({
    target: kineticRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const manifestoText = isId
    ? "KAMI MERANCANG SISTEM VISUAL DI MANA STRATEGI MEREK, FILM, KOMUNIKASI KORPORASI, DAN DESAIN RUANG MENYATU MENJADI PENGALAMAN YANG BERMAKNA."
    : "WE ARCHITECT VISUAL SYSTEMS WHERE BRAND STRATEGY, CINEMATIC PRODUCTION, CORPORATE COMMUNICATION, AND SPATIAL DESIGN CONVERGE INTO MEANINGFUL EXPERIENCES.";
  const manifestoWords = manifestoText.split(" ");

  const workPillars = useMemo(
    () => [
      { id: "ALL", label: isId ? "Semua" : "All" },
      { id: "brand-identity", label: isId ? "Merek & Identitas" : "Brand & Identity" },
      { id: "content-film", label: isId ? "Konten & Film" : "Content & Film" },
      {
        id: "sustainability-corporate",
        label: isId ? "Keberlanjutan & Korporasi" : "Sustainability & Corporate",
      },
      {
        id: "spatial-experiential",
        label: isId ? "Ruang & Pengalaman" : "Spatial & Experiential",
      },
    ],
    [isId]
  );

  const displayedProjects = useMemo(() => {
    const spatialSlugs = new Set([
      "vale-base-metals-exhibition-booth-2025",
      "hm-sampoerna-corporate-ramadan-gathering",
      "bni-loyalty-golf-tournament",
      "aspgi-golf-superintendent-seminar-identity",
      "erfina-kencana-regency-exhibition-booth",
      "royal-hotel-bogor-lounge-bar-spatial",
      "omron-robotics-event-backwall",
      "samdhana-institute-jambore-nusantara",
      "hospitality-wood-brass-sign-system",
      "pt-yasunli-palm-hill-golf-cart-branding",
      "birdie-exhibition-booth-commercial-photography",
    ]);

    const filtered =
      activeCategory === "ALL"
        ? publishedProjects
        : publishedProjects.filter((p) => {
            if (activeCategory === "brand-identity") {
              return (
                p.category === "Branding & Identity" ||
                p.slug.includes("corporate-identity") ||
                p.slug.includes("brand-identity")
              );
            }
            if (activeCategory === "content-film") {
              return (
                p.category === "Photography" ||
                p.category === "Videography" ||
                Boolean(p.videoUrls && p.videoUrls.length > 0) ||
                p.slug.includes("pisangnoona")
              );
            }
            if (activeCategory === "sustainability-corporate") {
              return (
                p.category === "Corporate Communication" ||
                p.category === "Editorial & Publication" ||
                p.category === "Digital Campaign" ||
                p.slug.includes("sustainability") ||
                p.slug.includes("annual") ||
                p.slug.includes("calendar") ||
                p.slug.includes("company-profile")
              );
            }
            if (activeCategory === "spatial-experiential") {
              return (
                spatialSlugs.has(p.slug) ||
                p.slug.includes("booth") ||
                p.slug.includes("spatial") ||
                p.slug.includes("sign-system") ||
                p.slug.includes("backwall") ||
                p.slug.includes("gathering") ||
                p.slug.includes("jambore")
              );
            }
            return true;
          });
    return filtered.slice(0, 6);
  }, [publishedProjects, activeCategory]);

  const collaborationModes = isId
    ? [
        {
          code: "01 / BERBASIS PROYEK",
          title: "Karya Terfokus",
          subtitle: "2 – 6 Minggu · Ruang Lingkup Spesifik",
          description:
            "Ideal untuk kebutuhan terukur seperti penyegaran identitas merek, laporan tahunan/keberlanjutan, profil perusahaan, atau fotografi & film komersial.",
          items: [
            "Briefing strategis & arahan kreatif",
            "Eksekusi desain atau produksi visual",
            "Final master siap cetak & digital",
            "Serah terima aset lengkap & terstruktur",
          ],
          preferred: false,
        },
        {
          code: "02 / PRODUKSI TERPADU",
          title: "Mitra Produksi Terpadu",
          subtitle: "Menyeluruh · Konsep hingga Eksekusi Lapangan",
          description:
            "Model kolaborasi unggulan WTK untuk peluncuran merek, pameran berskala besar, kampanye korporasi, hingga acara institusi dari hulu ke hilir.",
          items: [
            "Strategi kreatif, identitas & arahan visual",
            "Produksi film, fotografi & konten digital",
            "Desain booth, panggung & tata ruang pameran",
            "Koordinasi teknis penuh hingga hari pelaksanaan",
          ],
          preferred: true,
        },
        {
          code: "03 / KEMITRAAN TAHUNAN",
          title: "Kemitraan Tahunan",
          subtitle: "Kolaborasi Berkelanjutan · Tim Khusus",
          description:
            "Dirancang bagi korporasi, BUMN, dan institusi yang membutuhkan kesinambungan komunikasi visual, konten digital, dan dokumentasi operasional sepanjang tahun.",
          items: [
            "Penjagaan konsistensi identitas merek",
            "Produksi konten media sosial & komunikasi internal",
            "Dokumentasi berkala proyek & kegiatan perusahaan",
            "Prioritas jadwal produksi & konsultasi kreatif",
          ],
          preferred: false,
        },
      ]
    : [
        {
          code: "01 / PROJECT-BASED",
          title: "Focused Engagement",
          subtitle: "2 – 6 Weeks · Defined Deliverable Scope",
          description:
            "Built for targeted corporate initiatives such as brand identity refresh, annual & sustainability reporting, company profiles, or commercial film & photography.",
          items: [
            "Strategic discovery & creative direction",
            "Dedicated visual design or production sprint",
            "Print-ready & digital master delivery",
            "Structured source archive handover",
          ],
          preferred: false,
        },
        {
          code: "02 / INTEGRATED PRODUCTION",
          title: "End-to-End Partner",
          subtitle: "Full Lifecycle · Concept to On-Site Execution",
          description:
            "WTK’s signature integrated model for flagship launches, national exhibitions, institutional campaigns, and multi-channel brand experiences.",
          items: [
            "Creative strategy, brand system & art direction",
            "Film, industrial photography & digital assets",
            "Exhibition booth, stage & spatial fabrication",
            "Full technical coordination through live execution",
          ],
          preferred: true,
        },
        {
          code: "03 / ANNUAL RETAINER",
          title: "Dedicated Stewardship",
          subtitle: "Ongoing Partnership · Embedded Creative Team",
          description:
            "Tailored for enterprises and institutions requiring year-round corporate communication, digital content, and operational documentation.",
          items: [
            "Consistent brand governance & design support",
            "Monthly digital content & stakeholder comms",
            "Scheduled industrial & corporate documentation",
            "Priority agency scheduling & creative advisory",
          ],
          preferred: false,
        },
      ];

  const faqs = isId
    ? [
        {
          tag: "LAYANAN & RUANG LINGKUP",
          q: "Apa saja bidang pekerjaan utama PT Warna Timur Kreasindo (WTK)?",
          a: "WTK menangani empat pilar strategis terpadu: Merek & Identitas, Konten & Produksi, Komunikasi Korporasi & Keberlanjutan (ESG/Annual Report), serta Desain Ruang & Pengalaman.",
        },
        {
          tag: "SEKTOR KLIEN",
          q: "Apakah WTK berpengalaman menangani perusahaan korporasi, tambang, dan institusi pemerintah?",
          a: "Ya. Selama ini kami dipercaya oleh lebih dari 36 perusahaan dan institusi nasional maupun multinasional, mulai dari perbankan (Bank Indonesia, BRI, BNI), pertambangan & energi (STM, STG, Vale, BUMA, PT Masmindo), hingga instansi pemerintah dan properti.",
        },
        {
          tag: "JANGKAUAN PRODUKSI",
          q: "Apakah WTK dapat melayani produksi dan peliputan di luar Jabodetabek?",
          a: "Tentu. Agensi kami berbasis di Bogor–Jakarta dan tim produksi kami rutin bertugas di berbagai wilayah Indonesia—termasuk proyek lapangan di Sumbawa, Sulawesi, Kalimantan, hingga Kepulauan Riau.",
        },
        {
          tag: "ALUR KERJA",
          q: "Bagaimana cara memulai diskusi proyek atau meminta penawaran?",
          a: "Anda cukup mengisi formulir di bagian bawah halaman ini atau menghubungi kami langsung melalui WhatsApp/email resmi hello@warnatimur.com. Tim kami akan menjadwalkan sesi briefing awal dan menyiapkan proposal terstruktur.",
        },
      ]
    : [
        {
          tag: "SERVICES & SCOPE",
          q: "What are PT Warna Timur Kreasindo’s core capabilities?",
          a: "WTK operates across four strategic pillars: Brand & Identity, Content & Production, Corporate & Sustainability Communication (ESG/Annual Reports), and Spatial & Experiential Design.",
        },
        {
          tag: "CLIENT SECTORS",
          q: "Does WTK work with enterprise, industrial, mining, and government institutions?",
          a: "Yes. We have partnered with 36+ leading organizations across banking (Bank Indonesia, BRI, BNI), mining & energy (STM, STG, Vale, BUMA, PT Masmindo), government institutions, and commercial hospitality.",
        },
        {
          tag: "PRODUCTION COVERAGE",
          q: "Can WTK handle on-site production outside Jakarta and Bogor?",
          a: "Absolutely. While our agency is based in Bogor–Jakarta, our production crews regularly deploy across Indonesia—including remote industrial sites in Sumbawa, Sulawesi, Kalimantan, and the Riau Islands.",
        },
        {
          tag: "GETTING STARTED",
          q: "How do we initiate a project or request a tailored proposal?",
          a: "Submit your brief using the contact form below or reach us directly at hello@warnatimur.com / WhatsApp. Our team will follow up to schedule an initial discovery session and prepare a structured proposal.",
        },
      ];

  const heroImg = "/images/wtk/hero-tenun-wtk.jpg";

  function toggleHeroPlayback() {
    const vid = heroVideoRef.current;
    if (heroPlaying) {
      vid?.pause();
      setHeroPlaying(false);
    } else {
      vid?.play().catch(() => {});
      setHeroPlaying(true);
    }
  }

  function toggleHeroSound() {
    const vid = heroVideoRef.current;
    const next = !soundOn;
    if (vid) {
      vid.muted = !next;
      if (next && vid.paused) {
        vid.play().catch(() => {});
        setHeroPlaying(true);
      }
    }
    setSoundOn(next);
  }

  const studioImg =
    hp?.studioImageUrl ||
    publishedProjects[0]?.coverImageUrl ||
    "/images/wtk/hero-editorial-wtk.jpg";
  const parallaxImg =
    hp?.ctaImageUrl ||
    publishedProjects.find((p) => p.slug.includes("industrial"))
      ?.coverImageUrl ||
    publishedProjects[1]?.coverImageUrl ||
    heroImg;

  const firstVideo = hp?.showreelVideos?.[0];

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!fullName.trim() || !email.trim() || !projectBrief.trim()) {
      setFormError(
        isId
          ? "Mohon lengkapi nama, email, dan ringkasan proyek Anda."
          : "Please complete your name, email, and project brief."
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          services: serviceChoice ? [serviceChoice] : [],
          projectBrief: projectBrief.trim(),
          website: "",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Gagal mengirim permintaan.");
      }
      setSubmitted(true);
      setFullName("");
      setEmail("");
      setCompany("");
      setProjectBrief("");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : isId
            ? "Terjadi kendala saat mengirim. Silakan coba lagi."
            : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0A09] text-[#111110] selection:bg-[#D9381E] selection:text-white">
      <EchoCustomCursor />
      {/* =========================================================
          FLOATING GLASSMORPHIC PILL NAVBAR (ECHO-INSPIRED)
         ========================================================= */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <div
          className={`mx-auto flex max-w-[1380px] items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? "border border-white/15 bg-[#121211]/88 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-5"
              : "bg-transparent px-1 py-2"
          }`}
        >
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/wtk/logo/wtk-logo-white-letter.png"
              alt="PT Warna Timur Kreasindo"
              width={180}
              height={54}
              priority
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-9 sm:h-10" : "h-11 sm:h-13"
              }`}
            />
          </a>

          {/* Center Glassmorphic Pill Nav — B2B Agency Architecture */}
          <nav
            aria-label="Preview navigation"
            className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2 py-1.5 backdrop-blur-md md:flex"
          >
            {[
              { href: "#studio", label: isId ? "TENTANG" : "ABOUT" },
              { href: "#capabilities", label: isId ? "LAYANAN" : "SERVICES" },
              { href: "#work", label: isId ? "KARYA" : "WORKS" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1 font-mono text-[11px] tracking-[0.12em] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Desktop ID|EN + CTA; Mobile compact ID|EN + Menu Drawer Button */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={isId ? "Pilih bahasa" : "Select language"}
              className="inline-flex items-center rounded-full border border-white/20 bg-black/45 p-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  isId
                    ? "bg-white text-[#111110]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  !isId
                    ? "bg-white text-[#111110]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111110] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
            >
              <span>{isId ? "HUBUNGI KAMI" : "CONTACT US"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={isId ? "Buka menu navigasi" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111110] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A09]/96 px-6 pt-28 pb-10 text-white backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/12 border-y border-white/12">
              {[
                { href: "#studio", num: "01", label: isId ? "TENTANG" : "ABOUT" },
                { href: "#capabilities", num: "02", label: isId ? "LAYANAN" : "SERVICES" },
                { href: "#work", num: "03", label: isId ? "KARYA" : "WORKS" },
                { href: "#contact", num: "04", label: isId ? "KONTAK" : "CONTACT" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-5 font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-[-0.02em] text-white transition-colors hover:text-[#D9381E]"
                >
                  <span>{item.label}</span>
                  <span style={{ color: ACCENT }} className="font-mono text-xs">
                    {item.num}
                  </span>
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#111110]"
            >
              <span>{isId ? "HUBUNGI KAMI" : "CONTACT US"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* =========================================================
          HERO — FULL-VIEWPORT ATMOSPHERIC SHOWCASE
         ========================================================= */}
      <section
        id="top"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#3B140E] pt-24 pb-8 text-white sm:pt-28 sm:pb-8"
      >
        {/* Seamless Crimson-Terracotta Atmospheric Headroom Backdrop (especially for tall mobile screens) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 32% 18%, rgba(168, 58, 34, 0.72) 0%, rgba(78, 24, 16, 0.92) 48%, rgba(22, 8, 6, 1) 100%)",
          }}
        />

        {/* Pure Hardware-Accelerated Seamless Google Flow Veo 3.1 Tenun Hero Video
            On mobile (<sm): shifted smoothly downward with a feathered top alpha mask so her head & eyes sit in the center below the header + copy (instant natural headroom without regenerating the video!) */}
        <video
          ref={heroVideoRef}
          src="/videos/hero-wtk-tenun.mp4?v=flow-dissolve1"
          poster="/videos/hero-wtk-tenun-poster.jpg"
          autoPlay
          loop
          muted={!soundOn}
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-x-0 top-[18%] h-[82%] w-full object-cover object-[56%_8%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_100%)] sm:inset-0 sm:h-full sm:object-[center_18%] sm:[mask-image:none]"
        />

        {/* Editorial Readability Gradient (Clear top headroom band + bright unobstructed face + strong bottom for wordmark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,8,6,0.45) 0%, rgba(22,8,6,0.14) 28%, rgba(14,6,5,0.03) 56%, rgba(12,5,4,0.86) 100%), linear-gradient(90deg, rgba(16,6,5,0.44) 0%, rgba(16,6,5,0.05) 48%, rgba(16,6,5,0.14) 100%)",
          }}
        />

        {/* Hero Statement — Positioned high on mobile (above face like Echo Studio), vertically balanced on desktop */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-start pt-4 px-5 sm:justify-center sm:pt-0 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[330px] border-l-2 border-white/90 pl-4 sm:max-w-[440px] sm:pl-5"
          >
            <p className="font-[family-name:var(--font-display)] text-lg font-bold uppercase leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-[26px]">
              {isId ? (
                <>
                  <span className="block">MENGUBAH GAGASAN KREATIF</span>
                  <span className="block">MENJADI DAMPAK NYATA.</span>
                </>
              ) : (
                <>
                  <span className="block">TURNING CREATIVE IDEAS</span>
                  <span className="block">INTO MEANINGFUL IMPACT.</span>
                </>
              )}
            </p>
            <p className="mt-3 max-w-[40ch] text-pretty text-[14px] font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[15px]">
              {isId
                ? "Kami bermitra dengan brand, korporasi, dan organisasi untuk mengubah visi strategis menjadi cerita, identitas, dan pengalaman nyata yang berdampak."
                : "We partner with brands, corporations, and organizations to transform strategic vision into compelling stories, identities, and tangible experiences."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-5 sm:mt-8"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border-b border-white/60 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] transition-colors hover:border-white sm:text-xs"
            >
              <span>{isId ? "LIHAT KARYA KAMI" : "VIEW OUR WORK"}</span>
              <span className="inline-block h-px w-8 bg-white/75 transition-all group-hover:w-12" />
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-[#111110] sm:text-[11px]"
            >
              <span>{isId ? "MARI BERKOLABORASI" : "LET’S COLLABORATE"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Bottom Meta + Giant Edge-to-Edge Wordmark */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/90">
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span
                  style={{ backgroundColor: ACCENT }}
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white/90 animate-pulse" />
              </span>
              <span>
                {isId
                  ? "AGENSI KREATIF STRATEGIS / 2026"
                  : "STRATEGIC CREATIVE AGENCY / 2026"}
              </span>
            </p>
            <div className="inline-flex items-center divide-x divide-white/25 rounded-full border border-white/25 bg-black/35 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/95 backdrop-blur-md">
              <button
                type="button"
                onClick={toggleHeroPlayback}
                className="inline-flex items-center gap-1.5 pr-3 transition-colors hover:text-white"
              >
                {heroPlaying ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>{isId ? "JEDA" : "PAUSE"}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span>{isId ? "PUTAR" : "PLAY"}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={toggleHeroSound}
                className="inline-flex items-center gap-1.5 pl-3 transition-colors hover:text-white"
              >
                {soundOn ? (
                  <>
                    <Volume2 className="h-3 w-3" />
                    <span>{isId ? "SUARA AKTIF" : "SOUND ON"}</span>
                    <span className="ml-0.5 inline-flex items-end gap-[2px] h-2.5">
                      <span className="w-[2px] bg-white animate-[pulse_0.6s_ease-in-out_infinite] h-2.5" />
                      <span className="w-[2px] bg-white animate-[pulse_0.45s_ease-in-out_infinite_0.15s] h-1.5" />
                      <span className="w-[2px] bg-white animate-[pulse_0.55s_ease-in-out_infinite_0.3s] h-2" />
                    </span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3 w-3" />
                    <span>{isId ? "SUARA MATI" : "SOUND OFF"}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <h1 className="select-none font-[family-name:var(--font-display)] text-[clamp(2.5rem,11vw,10.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white">
            WARNA{" "}
            <span style={{ color: ACCENT }} className="inline-block px-1">
              /
            </span>{" "}
            TIMUR
          </h1>
        </div>
      </section>

      {/* =========================================================
          01 / STUDIO — SCROLL-LINKED MANIFESTO & PHILOSOPHY (LIGHT)
         ========================================================= */}
      <section
        id="studio"
        className="scroll-mt-24 bg-[#F3F2EE] pt-20 pb-0 text-[#111110] sm:pt-28 lg:pt-36"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          {/* Top Hairline Bar */}
          <div className="flex items-center justify-between border-b border-black/12 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-black/60">
            <span>
              <strong style={{ color: ACCENT }}>01</strong> /{" "}
              {isId ? "TENTANG KAMI" : "ABOUT US"}
            </span>
            <span>PT WARNA TIMUR KREASINDO</span>
          </div>

          {/* Scroll-Linked Progressive Opacity Manifesto */}
          <div ref={manifestoRef} className="py-14 sm:py-20">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,4.6vw,4.25rem)] font-bold uppercase leading-[1.06] tracking-[-0.03em] text-[#111110]">
              {manifestoWords.map((word, idx) => {
                const start = idx / manifestoWords.length;
                const end = Math.min(1, start + 1.4 / manifestoWords.length);
                return (
                  <ScrollWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={manifestoProgress}
                    range={[start, end]}
                  />
                );
              })}
            </h2>
          </div>
        </div>

        {/* Full-Bleed Edge-to-Edge Eastern Sunrise Band: Philosophy / WTK Medallion / Disciplines */}
        <div className="relative w-full overflow-hidden bg-[#120E0B] py-16 text-white sm:py-24 lg:py-28">
          {/* Full-Bleed Eastern Indonesia Sunrise Backdrop */}
          <Image
            src="/images/wtk/studio-sunrise-bg.jpg"
            alt="Eastern Indonesia Sunrise — Warna Timur"
            fill
            sizes="100vw"
            className="pointer-events-none object-cover object-center"
          />

          {/* Engineered Dual-Side Readability Scrim (keeps central sunrise glowing behind WTK medallion while giving left & right text crisp contrast) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(12,10,9,0.82) 0%, rgba(12,10,9,0.50) 34%, rgba(12,10,9,0.18) 50%, rgba(12,10,9,0.54) 66%, rgba(12,10,9,0.86) 100%), linear-gradient(180deg, rgba(12,10,9,0.34) 0%, rgba(12,10,9,0.10) 50%, rgba(12,10,9,0.52) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left: Philosophy */}
            <div className="rounded-2xl border border-white/12 bg-black/28 p-6 backdrop-blur-md lg:col-span-4 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFB899]">
                {isId ? "FILOSOFI" : "PHILOSOPHY"}
              </p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold leading-snug tracking-[-0.015em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-2xl">
                {isId
                  ? "Bukan sekadar vendor teknis — kami adalah mitra kreatif yang menyatukan strategi, estetika, dan eksekusi lapangan."
                  : "More than a production vendor — we unite creative strategy, visual craft, and reliable execution from concept to final delivery."}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                {isId
                  ? "Dari identitas merek hingga pameran berskala nasional, setiap karya dirancang agar relevan secara bisnis, kuat secara visual, dan siap dieksekusi nyata."
                  : "From corporate brand systems to national exhibitions, every project is engineered for commercial clarity, visual longevity, and real-world impact."}
              </p>
            </div>

            {/* Center: Interactive Mouse-Reactive WTK Logogram Medallion (framed over the rising sun!) */}
            <div className="flex justify-center lg:col-span-4">
              <WtkInteractiveFigureMedallion />
            </div>

            {/* Right: Interactive Disciplines List */}
            <div className="rounded-2xl border border-white/15 bg-black/38 p-5 backdrop-blur-md sm:p-6 lg:col-span-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFB899]">
                {isId ? "DISIPLIN UTAMA" : "DISCIPLINES"}
              </p>
              <div className="mt-4 divide-y divide-white/15 border-y border-white/15">
                {publishedServices.map((srv, idx) => {
                  const isActive = activeDiscipline === idx;
                  const idSrv = SERVICE_LOCALE_ID[idx];
                  const displayTitle = isId && idSrv ? idSrv.title : srv.title;
                  const displaySummary =
                    isId && idSrv ? idSrv.summary : srv.summary;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setActiveDiscipline(isActive ? null : idx)}
                      className="group flex w-full flex-col py-3.5 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.02em] transition-colors sm:text-base ${
                            isActive
                              ? "text-[#FF8559]"
                              : "text-white group-hover:text-[#FFB899]"
                          }`}
                        >
                          {srv.indexCode} · {displayTitle}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-[#FF8559]"
                              : "text-white/55 group-hover:text-white"
                          }`}
                        />
                      </div>
                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pt-2 text-xs leading-relaxed text-white/85"
                          >
                            {displaySummary}
                          </motion.p>
                        ) : null}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR WORK — LARGE EDITORIAL SHOWCASE CARDS (LIGHT)
         ========================================================= */}
      <section
        id="work"
        className="scroll-mt-24 border-t border-black/10 bg-[#F3F2EE] py-20 text-[#111110] sm:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/12 pb-8">
            <div>
              <p
                style={{ color: ACCENT }}
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                {isId ? "PORTOFOLIO NYATA WTK" : "PORTFOLIO ARCHIVE"}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-[-0.03em] text-[#111110] sm:text-6xl">
                {isId ? "KARYA KAMI" : "OUR WORK"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {workPillars.map((pillar) => {
                const active = activeCategory === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveCategory(pillar.id)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? "border-[#D9381E] bg-[#D9381E] text-white"
                        : "border-black/15 bg-white/60 text-black/70 hover:border-black/40 hover:text-black"
                    }`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Editorial Rounded Cards (Echo Studio Style) */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {displayedProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                <Link
                  href={`/${lang}/work/${project.slug}`}
                  className="relative block aspect-[16/11] overflow-hidden rounded-[26px] border border-black/8 bg-[#E6E4DD] shadow-[0_12px_36px_rgba(0,0,0,0.06)]"
                >
                  <Image
                    src={project.coverImageUrl}
                    alt={project.coverAlt || project.title}
                    fill
                    unoptimized={project.coverImageUrl.startsWith("/api/uploads/")}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Frosted Glass Badges (Echo Signature) */}
                  <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/25 bg-black/45 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {translateCategory(project.category, isId)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.videoUrls && project.videoUrls.length > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D9381E] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white shadow">
                          <Play className="h-2.5 w-2.5 fill-current" />
                          FILM
                        </span>
                      ) : null}
                      <span className="rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-white backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Subtle Hover Action Pill */}
                  <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-end opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#111110] shadow-lg">
                      {isId ? "BACA STUDI KASUS" : "READ CASE STUDY"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>

                <div className="mt-4 flex items-start justify-between gap-4 px-1">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-black/50">
                      {project.clientName} · {project.sector}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[#111110] transition-colors group-hover:text-[#D9381E] sm:text-2xl">
                      <Link href={`/${lang}/work/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    {project.deliverables && project.deliverables.length > 0 ? (
                      <p className="mt-1.5 line-clamp-1 font-mono text-[10px] uppercase tracking-[0.06em] text-black/50">
                        {project.deliverables.slice(0, 3).join(" • ")}
                      </p>
                    ) : null}
                  </div>
                  <span className="font-mono text-xs text-black/40">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link
              href={`/${lang}/work`}
              className="inline-flex items-center gap-2 rounded-full border border-[#111110] bg-[#111110] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#D9381E] hover:border-[#D9381E]"
            >
              <span>
                {isId
                  ? `JELAJAHI SEMUA ${publishedProjects.length} PROYEK`
                  : `EXPLORE ALL ${publishedProjects.length} PROJECTS`}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR CLIENTS & INSTITUTIONAL PARTNERS (36 NORMALIZED LOGOS)
         ========================================================= */}
      <section className="border-t border-black/10 bg-[#ECEAE4] py-16 text-[#111110]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-black/55">
            {isId
              ? "KLIEN & MITRA INSTITUSI KAMI"
              : "OUR CLIENTS & INSTITUTIONAL PARTNERS"}
          </p>
          <ClientLogoMarquee clients={clients} />
        </div>
      </section>

      {/* =========================================================
          02 / CAPABILITIES — DARK OBSIDIAN KINETIC BAND
         ========================================================= */}
      <section
        id="capabilities"
        className="scroll-mt-24 bg-[#0A0A09] py-24 text-white sm:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex items-center justify-between border-b border-white/12 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            <span>
              <strong style={{ color: ACCENT }}>02</strong> /{" "}
              {isId ? "KAPABILITAS" : "CAPABILITIES"}
            </span>
            <span>{isId ? "EMPAT PILAR TERPADU" : "CORE DISCIPLINES"}</span>
          </div>

          {/* 3-Line Kinetic Statement (Echo Signature) */}
          <div ref={kineticRef} className="space-y-3 py-16 sm:py-24">
            {(isId
              ? [
                  "GAGASAN BERUBAH MENJADI BENTUK.",
                  "BENTUK BERKEMBANG MENJADI CERITA.",
                  "CERITA MENCIPTAKAN DAMPAK NYATA.",
                ]
              : [
                  "CONCEPT TRANSFORMS INTO FORM.",
                  "FORM EVOLVES INTO STORY.",
                  "STORY CREATES MEANINGFUL IMPACT.",
                ]
            ).map((line, i) => (
              <KineticLine
                key={line}
                text={line}
                index={i}
                progress={kineticProgress}
              />
            ))}
          </div>

          {/* 4 Sticky Stacking Capabilities Cards (Echo Studio Deck) */}
          <div className="relative mt-6 space-y-8 border-t border-white/12 pt-14 pb-10">
            {publishedServices.map((srv, idx) => {
              const IconComp = [Layers, Camera, Globe, Boxes][idx % 4];
              const idSrv = SERVICE_LOCALE_ID[idx];
              const cardSublabel =
                isId && idSrv
                  ? idSrv.sublabel
                  : SERVICE_SUBLABELS_EN[idx % 4];
              const cardTitle = isId && idSrv ? idSrv.title : srv.title;
              const cardSummary = isId && idSrv ? idSrv.summary : srv.summary;
              const cardDeliverables =
                isId && idSrv
                  ? idSrv.deliverables
                  : srv.deliverables.slice(0, 5);

              const stickyTop = 92 + idx * 28;
              const totalStr = String(publishedServices.length).padStart(2, "0");
              const numStr = String(idx + 1).padStart(2, "0");

              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ top: `${stickyTop}px`, zIndex: 10 + idx }}
                  className="group sticky relative overflow-hidden rounded-[28px] border border-white/12 bg-[#111115] p-7 shadow-[0_-20px_55px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-[#D9381E]/55 sm:p-10 lg:p-12"
                >
                  {/* Giant Subtle Background Watermark Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute top-4 right-8 font-[family-name:var(--font-display)] text-[6.5rem] font-bold leading-none tracking-[-0.05em] text-white/[0.04] sm:text-[9.5rem]"
                  >
                    {numStr}
                  </span>

                  <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                    {/* Left Column: Red Index + Dark Icon Tile */}
                    <div className="flex items-center gap-6 md:col-span-3 md:flex-col md:items-start md:gap-5">
                      <span
                        style={{ color: ACCENT }}
                        className="font-mono text-xs font-semibold tracking-[0.18em]"
                      >
                        {numStr} / {totalStr}
                      </span>
                      <div className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-white/10 bg-[#191920] shadow-inner transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24">
                        <IconComp
                          style={{ color: ACCENT }}
                          className="h-9 w-9 sm:h-10 sm:w-10"
                          strokeWidth={1.7}
                        />
                      </div>
                    </div>

                    {/* Right Column: Subtitle, Big Title, Description, Deliverable Pills */}
                    <div className="md:col-span-9">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                            {cardSublabel}
                          </p>
                          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold uppercase leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.6rem]">
                            {cardTitle}
                          </h3>
                        </div>

                        <Link
                          href={`/${lang}/services`}
                          aria-label={cardTitle}
                          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-all group-hover:border-[#D9381E] group-hover:bg-[#D9381E] group-hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                        {cardSummary}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2.5">
                        {cardDeliverables.map((del) => (
                          <span
                            key={del}
                            className="rounded-full border border-white/12 bg-[#1A1A22] px-4 py-1.5 font-mono text-[11px] tracking-[0.03em] text-white/80 transition-colors group-hover:border-white/20"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          03 / COLLABORATION MODES (LIGHT STONE BAND)
         ========================================================= */}
      <section className="bg-[#F3F2EE] py-20 text-[#111110] sm:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/12 pb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/55">
                <strong style={{ color: ACCENT }}>03</strong> /{" "}
                {isId ? "MODEL KOLABORASI" : "COLLABORATION MODES"}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-[-0.03em] sm:text-5xl">
                {isId ? "SKEMA " : "PARTNERSHIP "}
                <span style={{ color: ACCENT }}>
                  {isId ? "KEMITRAAN" : "ARCHITECTURE"}
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-black/65">
              {isId
                ? "Fleksibel mengikuti skala proyek perusahaan, institusi, maupun kampanye merek Anda."
                : "Structured engagement models tailored to corporate, institutional, and commercial brand teams."}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {collaborationModes.map((mode) => (
              <div
                key={mode.code}
                className={`flex flex-col justify-between rounded-[24px] border p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                  mode.preferred
                    ? "border-[#111110] bg-[#111110] text-white shadow-xl"
                    : "border-black/12 bg-white text-[#111110]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                        mode.preferred ? "text-white/65" : "text-black/50"
                      }`}
                    >
                      {mode.code}
                    </span>
                    {mode.preferred ? (
                      <span
                        style={{ backgroundColor: ACCENT }}
                        className="rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-white"
                      >
                        {isId ? "REKOMENDASI" : "PREFERRED"}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em]">
                    {mode.title}
                  </h3>
                  <p
                    className={`mt-1 font-mono text-[11px] ${
                      mode.preferred ? "text-white/60" : "text-black/50"
                    }`}
                  >
                    {mode.subtitle}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      mode.preferred ? "text-white/75" : "text-black/65"
                    }`}
                  >
                    {mode.description}
                  </p>

                  <ul
                    className={`mt-6 space-y-2.5 border-t pt-5 text-sm ${
                      mode.preferred
                        ? "border-white/12 text-white/85"
                        : "border-black/10 text-black/80"
                    }`}
                  >
                    {mode.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          style={{ color: ACCENT }}
                          className="mt-0.5 h-4 w-4 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    mode.preferred
                      ? "bg-white text-[#111110] hover:bg-[#D9381E] hover:text-white"
                      : "border border-black/20 text-[#111110] hover:border-[#111110] hover:bg-[#111110] hover:text-white"
                  }`}
                >
                  <span>{isId ? "DISKUSIKAN SKEMA INI" : "DISCUSS THIS MODEL"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          MID-PAGE ATMOSPHERIC TYPEWRITER BANNER (ECHO STUDIO STYLE)
         ========================================================= */}
      <section className="relative flex min-h-[82vh] flex-col items-center justify-center overflow-hidden bg-[#0A0A09] py-28 text-white sm:py-36">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.02, 1.08, 1.02] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={parallaxImg}
            alt="WTK Production"
            fill
            unoptimized={parallaxImg.startsWith("/api/uploads/")}
            className="object-cover object-center opacity-40 brightness-[0.75]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(16,12,11,0.32) 0%, rgba(10,10,9,0.88) 85%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 text-center sm:px-8">
          {/* Giant 2-Line Live Typewriter Headline */}
          <div className="flex min-h-[11rem] flex-col items-center justify-center sm:min-h-[16rem] lg:min-h-[19rem]">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,8.8vw,7.5rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] text-white">
              <span className="block min-h-[1em]">{activeTypewriter.l1 || "\u00A0"}</span>
              <span className="block min-h-[1em]">{activeTypewriter.l2 || "\u00A0"}</span>
            </h2>
          </div>

          {/* Iconic Tall Vertical Crimson-Vermilion Block Cursor */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [1, 1, 0.15, 0.15, 1] }}
            transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
            style={{ backgroundColor: ACCENT }}
            className="mt-6 h-14 w-4 sm:mt-8 sm:h-20 sm:w-5"
          />

          <div className="mt-10 sm:mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#111110] shadow-xl transition-transform hover:scale-[1.04] active:scale-[0.98]"
            >
              <span>{isId ? "MULAI PROYEK" : "START A PROJECT"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          04 / FAQ — HAIRLINE ACCORDION (LIGHT STONE BAND)
         ========================================================= */}
      <section className="bg-[#F3F2EE] py-20 text-[#111110] sm:py-28">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="border-b border-black/12 pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/55">
              <strong style={{ color: ACCENT }}>04</strong> / FAQ
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold uppercase tracking-[-0.03em] sm:text-5xl">
              {isId ? "PERTANYAAN UMUM" : "COMMON QUESTIONS"}
            </h2>
          </div>

          <div className="divide-y divide-black/12">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-6 text-left"
                  >
                    <div>
                      <p
                        style={{ color: ACCENT }}
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                      >
                        {item.tag}
                      </p>
                      <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.01em] text-[#111110] sm:text-xl">
                        {item.q}
                      </h3>
                    </div>
                    <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#111110]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden pt-3 pr-12 text-sm leading-relaxed text-black/70"
                      >
                        {item.a}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          05 / CONTACT & MASSIVE FOOTER WORDMARK (DARK OBSIDIAN)
         ========================================================= */}
      <footer
        id="contact"
        className="scroll-mt-24 bg-[#0A0A09] pt-24 pb-8 text-white sm:pt-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Left Split: Oversized Heading + Direct Email */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
                <strong style={{ color: ACCENT }}>05</strong> /{" "}
                {isId ? "KONTAK" : "CONTACT"}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.96] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                {isId ? (
                  <>
                    PUNYA PROYEK
                    <br />
                    DALAM RENCANA?
                  </>
                ) : (
                  <>
                    HAVE A
                    <br />
                    PROJECT IN
                    <br />
                    MIND?
                  </>
                )}
              </h2>

              <a
                href={`mailto:${store.settings.email}`}
                className="mt-8 inline-block border-b-2 border-white/40 pb-1 font-[family-name:var(--font-display)] text-2xl font-medium text-white transition-colors hover:border-[#D9381E] hover:text-[#D9381E] sm:text-3xl"
              >
                {store.settings.email}
              </a>

              <div className="mt-8 space-y-1.5 text-sm text-white/60">
                <p>{store.settings.phone}</p>
                <p className="max-w-md">{store.settings.address}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">
                  {isId
                    ? "Senin — Jumat, 09:00 — 17:00 WIB"
                    : store.settings.operatingHours}
                </p>
              </div>
            </div>

            {/* Right Split: Echo-Style Minimal Underline Form */}
            <div className="lg:col-span-6">
              {submitted ? (
                <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-8 sm:p-10">
                  <p
                    style={{ color: ACCENT }}
                    className="font-mono text-xs uppercase tracking-[0.14em]"
                  >
                    {isId ? "TERKIRIM" : "RECEIVED"}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {isId
                      ? "Terima kasih! Brief proyek Anda sudah kami terima."
                      : "Thank you! Your project brief has been received."}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    {isId
                      ? "Tim WTK akan segera meninjau dan menghubungi Anda kembali."
                      : "Our agency team will review your brief and respond shortly."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-white/25 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:bg-white hover:text-[#111110]"
                  >
                    {isId ? "KIRIM PESAN LAIN" : "SEND ANOTHER"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-7">
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        {isId ? "NAMA LENGKAP *" : "NAME *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isId ? "Nama Anda" : "Your name"}
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        {isId ? "EMAIL *" : "EMAIL *"}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          isId ? "nama@perusahaan.com" : "name@company.com"
                        }
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        {isId ? "PERUSAHAAN / INSTITUSI" : "COMPANY"}
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isId ? "Nama organisasi" : "Organization"}
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        {isId ? "JENIS LAYANAN" : "PROJECT TYPE"}
                      </label>
                      <select
                        value={serviceChoice}
                        onChange={(e) => setServiceChoice(e.target.value)}
                        className="mt-2 w-full border-b border-white/20 bg-[#0A0A09] py-2.5 text-sm text-white focus:border-white focus:outline-none"
                      >
                        {publishedServices.map((s, idx) => {
                          const idSrv = SERVICE_LOCALE_ID[idx];
                          const label = isId && idSrv ? idSrv.title : s.title;
                          return (
                            <option key={s.id} value={s.title}>
                              {label}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      {isId ? "RINGKASAN PROYEK *" : "MESSAGE *"}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                      placeholder={
                        isId
                          ? "Ceritakan ruang lingkup, target, dan jadwal proyek Anda..."
                          : "Tell us about your scope, timeline, and goals..."
                      }
                      className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                    />
                  </div>

                  {formError ? (
                    <p className="text-xs text-[#FF7A66]">{formError}</p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 border border-white/35 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#D9381E] hover:bg-[#D9381E] disabled:opacity-50"
                  >
                    <span>
                      {submitting
                        ? isId
                          ? "MENGIRIM..."
                          : "SENDING..."
                        : isId
                          ? "KIRIM PERMINTAAN"
                          : "SEND INQUIRY"}
                    </span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar: Socials + Live WIB Clock */}
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://www.instagram.com/warnatimur/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                INSTAGRAM
              </a>
              <a
                href="https://wa.me/6281384333404"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WHATSAPP
              </a>
              <Link href={`/${lang}`} className="transition-colors hover:text-white">
                {isId ? "KEMBALI KE VERSI SAAT INI" : "BACK TO CURRENT SITE"}
              </Link>
            </div>
            <span>
              {isId ? "WAKTU LOKAL" : "LOCAL TIME"} / {studioTime}
            </span>
          </div>

          {/* Massive Edge-to-Edge Footer Wordmark (Echo Signature) */}
          <div className="mt-10 overflow-hidden">
            <p className="select-none text-center font-[family-name:var(--font-display)] text-[clamp(3rem,12.2vw,11rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white">
              WARNA{" "}
              <span
                style={{
                  color: ACCENT,
                  textShadow: "0 0 42px rgba(217, 56, 30, 0.55)",
                }}
              >
                /
              </span>{" "}
              TIMUR
            </p>
          </div>
        </div>
      </footer>

      {/* Showreel Modal */}
      <AnimatePresence>
        {showreelOpen && firstVideo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setShowreelOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#111110]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/80">
                  {firstVideo.title || "WTK SHOWREEL"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={firstVideo.url.replace("watch?v=", "embed/")}
                  title={firstVideo.title || "WTK Showreel"}
                  className="h-full w-full"
                  allow="autoplay; fullscreen"
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
