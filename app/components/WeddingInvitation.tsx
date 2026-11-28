"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WEDDING_CONFIG } from "../weddingConfig";

type Lang = "en" | "hi";

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  arrived: boolean;
}

declare global {
  interface Window {
    gsap?: {
      registerPlugin: (...args: unknown[]) => void;
      from: (target: unknown, vars: Record<string, unknown>) => void;
      to: (target: unknown, vars: Record<string, unknown>) => void;
    };
    ScrollTrigger?: unknown;
  }
}

const TRANSLATIONS = {
  en: {
    loadingText: "With love & blessings...",
    ganeshaMantra: "|| Salutations to Lord Ganesha ||",
    doorDate: "11 December 2026 • Varanasi",
    tapToOpen: "Tap to Open",
    playing: "Playing",
    muted: "Muted",
    heroSubtitle: "Shubh Vivah — Together with their families",
    heroDateCity: "Friday, 11 December 2026 • Varanasi, Uttar Pradesh",
    scroll: "Scroll",
    blessingsLine:
      "May Lord Ganesha, Lord Vishwanath & Maa Annapurna shower their eternal blessings.",
    blessingsInviteStart: "Our families cordially invite you to grace the wedding of",
    blessingsInviteEnd: "with your warm presence and blessings.",
    babuQuote: "\"Come to Mama's wedding with lots and lots of excitement – Babu!\"",
    saveTheDate: "Save The Date",
    untilPheras: "Until the Sacred Pheras",
    scratchBelow: "Scratch below to reveal our wedding date",
    youAreInvited: "You Are Invited",
    scratchHeartPrompt: "Scratch the heart to reveal the date",
    revealedCity: "Varanasi, Uttar Pradesh",
    tapToReveal: "Tap to reveal",
    dateDayShort: "11 DEC",
    dateYear: "2026",
    dateWeekday: "Friday",
    countdownLabels: ["Days", "Hours", "Minutes", "Seconds"],
    todayIsDay: "Today is the day!",
    todaySub: "We are delighted to celebrate this auspicious union with you.",
    twoSouls: "Two Souls, One Sacred Bond",
    groomAndBride: "The Groom & The Bride",
    theGroom: "The Groom",
    theBride: "The Bride",
    parentsLabel: "Parents",
    grandparentsLabel: "Grandparents",
    residenceLabel: "Residence",
    groomFull: "Kumar Parth Singh",
    groomParents: "Mrs. Sushma Singh & Shri Jai Prakash Singh",
    groomGrandparents: "Mrs. Sharda Singh & Shri Nand Kishore Singh",
    groomAddress: "Village & Post: Kohansi, District Varanasi – 221101",
    brideFull: "Ayushmati Muskan Singh",
    brideParents: "Mrs. Suman Singh & Shri Ajay Singh",
    brideGrandparents: "Late Smt. Phool Kumari Devi & Late Shri Bhola Singh",
    brideAddress: "Village: Chandapur, Post: Lohata, District Varanasi",
    programTimeline: "Program Timeline",
    auspiciousCeremonies: "Auspicious Ceremonies",
    joinUs: "Join us across these cherished traditions",
    dateLabel: "Date",
    timeLabel: "Time",
    whereWeGather: "Where We Gather",
    venueDirections: "Venue & Directions",
    mainVenueName: "Village and Post: Kohansi",
    mainVenueAddress: "District Varanasi – 221101, Uttar Pradesh",
    getDirections: "Get Directions",
    withWarmth: "With Warmth & Reverence",
    withLoveFamilies: "With Love From Our Families",
    footerHeading: "We can't wait to celebrate with you",
    footerCopy: "Parth & Muskan • 11 December 2026 • Varanasi",
    events: {
      tilak: {
        name: "Tilak Ceremony & Feast",
        dayBadge: "06",
        monthBadge: "DEC",
        weekday: "Sunday",
        date: "Sunday, 6 December 2026",
        time: "From 4:00 PM until the arrival of the guests",
      },
      haldi: {
        name: "Haldi Ceremony",
        dayBadge: "09",
        monthBadge: "DEC",
        weekday: "Wednesday",
        date: "Wednesday, 9 December 2026",
        time: "According to the auspicious wedding time (night)",
      },
      sangeet: {
        name: "Sangeet Ceremony",
        dayBadge: "10",
        monthBadge: "DEC",
        weekday: "Thursday",
        date: "Thursday, 10 December 2026",
        time: "According to the auspicious wedding time (night)",
      },
      wedding: {
        name: "Wedding Ceremony",
        dayBadge: "11",
        monthBadge: "DEC",
        weekday: "Friday",
        date: "Friday, 11 December 2026",
        time: "According to the auspicious wedding time (night)",
      },
      vidai: {
        name: "Farewell Ceremony (Vidai)",
        dayBadge: "12",
        monthBadge: "DEC",
        weekday: "Saturday",
        date: "Saturday, 12 December 2026",
        time: "Morning",
      },
    } as Record<string, { name: string; dayBadge: string; monthBadge: string; weekday: string; date: string; time: string }>,
    families: [
      { heading: "Cordially Invited By", names: ["Akshit Singh", "And the entire Singh family"] },
      { heading: "Hosts", names: ["Jai Prakash Singh", "Satya Prakash Singh", "Vidya Prakash Singh"] },
      { heading: "Humbly Invited By", names: ["Nand Kishore Singh"] },
    ],
  },
  hi: {
    loadingText: "प्रेम और आशीर्वाद के साथ...",
    ganeshaMantra: "|| श्री गणेशाय नमः ||",
    doorDate: "11 दिसम्बर 2026 • वाराणसी",
    tapToOpen: "निमंत्रण खोलें",
    playing: "संगीत चालू",
    muted: "म्यूट",
    heroSubtitle: "शुभ विवाह — सपरिवार सादर आमंत्रण",
    heroDateCity: "शुक्रवार, 11 दिसम्बर 2026 • वाराणसी, उत्तर प्रदेश",
    scroll: "नीचे देखें",
    blessingsLine: "भगवान गणेश, बाबा विश्वनाथ एवं माँ अन्नपूर्णा की असीम कृपा सदैव बनी रहे।",
    blessingsInviteStart: "हमारे परिवार आपको",
    blessingsInviteEnd: "के शुभ विवाह में पधारकर आशीर्वाद देने हेतु सादर आमंत्रित करते हैं।",
    babuQuote: "\"मामा की शादी में खूब सारा उत्साह लेकर जरूर आइएगा – बाबू!\"",
    saveTheDate: "शुभ तिथि",
    untilPheras: "शुभ फेरों की प्रतीक्षा",
    scratchBelow: "विवाह की तिथि देखने के लिए नीचे स्क्रैच करें",
    youAreInvited: "सप्रेम आमंत्रण",
    scratchHeartPrompt: "तिथि देखने के लिए दिल को स्क्रैच करें",
    revealedCity: "वाराणसी, उत्तर प्रदेश",
    tapToReveal: "तिथि देखने के लिए टैप करें",
    dateDayShort: "11 दिसम्बर",
    dateYear: "2026",
    dateWeekday: "शुक्रवार",
    countdownLabels: ["दिन", "घंटे", "मिनट", "सेकंड"],
    todayIsDay: "आज शुभ विवाह का दिन है!",
    todaySub: "इस पावन अवसर पर आपके स्नेह और आशीर्वाद की कामना है।",
    twoSouls: "दो आत्माएं, एक पावन बंधन",
    groomAndBride: "वर एवं वधू",
    theGroom: "वर",
    theBride: "वधू",
    parentsLabel: "माता-पिता",
    grandparentsLabel: "दादा-दादी",
    residenceLabel: "निवास",
    groomFull: "कुमार पार्थ सिंह",
    groomParents: "श्रीमती सुषमा सिंह एवं श्री जय प्रकाश सिंह",
    groomGrandparents: "श्रीमती शारदा सिंह एवं श्री नंद किशोर सिंह",
    groomAddress: "ग्राम व पोस्ट: कोहनसी, जिला वाराणसी – 221101",
    brideFull: "आयुष्मती मुस्कान सिंह",
    brideParents: "श्रीमती सुमन सिंह एवं श्री अजय सिंह",
    brideGrandparents: "स्व. श्रीमती फूल कुमारी देवी एवं स्व. श्री भोला सिंह",
    brideAddress: "ग्राम: चंदापुर, पोस्ट: लोहता, जिला वाराणसी",
    programTimeline: "मांगलिक कार्यक्रम",
    auspiciousCeremonies: "शुभ विवाह समारोह",
    joinUs: "इन पावन रस्मों में हमारे साथ शामिल हों",
    dateLabel: "दिनांक",
    timeLabel: "समय",
    whereWeGather: "विवाह स्थल",
    venueDirections: "स्थान एवं मार्ग",
    mainVenueName: "ग्राम व पोस्ट: कोहनसी",
    mainVenueAddress: "जिला वाराणसी – 221101, उत्तर प्रदेश",
    getDirections: "मार्ग देखें",
    withWarmth: "स्नेह एवं आदर सहित",
    withLoveFamilies: "दर्शनाभिलाषी एवं परिवारजन",
    footerHeading: "आपके स्नेहिल आगमन की प्रतीक्षा में",
    footerCopy: "पार्थ एवं मुस्कान • 11 दिसम्बर 2026 • वाराणसी",
    events: {
      tilak: {
        name: "तिलक समारोह एवं प्रीतिभोज",
        dayBadge: "06",
        monthBadge: "दिसम्बर",
        weekday: "रविवार",
        date: "रविवार, 6 दिसम्बर 2026",
        time: "सायं 4:00 बजे से आगमन तक",
      },
      haldi: {
        name: "हल्दी समारोह",
        dayBadge: "09",
        monthBadge: "दिसम्बर",
        weekday: "बुधवार",
        date: "बुधवार, 9 दिसम्बर 2026",
        time: "शुभ लग्नानुसार (रात्रि)",
      },
      sangeet: {
        name: "संगीत समारोह",
        dayBadge: "10",
        monthBadge: "दिसम्बर",
        weekday: "गुरुवार",
        date: "गुरुवार, 10 दिसम्बर 2026",
        time: "शुभ लग्नानुसार (रात्रि)",
      },
      wedding: {
        name: "शुभ विवाह समारोह",
        dayBadge: "11",
        monthBadge: "दिसम्बर",
        weekday: "शुक्रवार",
        date: "शुक्रवार, 11 दिसम्बर 2026",
        time: "शुभ लग्नानुसार (रात्रि)",
      },
      vidai: {
        name: "विदाई समारोह",
        dayBadge: "12",
        monthBadge: "दिसम्बर",
        weekday: "शनिवार",
        date: "शनिवार, 12 दिसम्बर 2026",
        time: "प्रातः",
      },
    } as Record<string, { name: string; dayBadge: string; monthBadge: string; weekday: string; date: string; time: string }>,
    families: [
      { heading: "स्नेही निवेदक", names: ["अक्षित सिंह", "एवं समस्त सिंह परिवार"] },
      { heading: "स्वागताकांक्षी", names: ["जय प्रकाश सिंह", "सत्य प्रकाश सिंह", "विद्या प्रकाश सिंह"] },
      { heading: "विनीत", names: ["नंद किशोर सिंह"] },
    ],
  },
} as const;

function HeartIcon({ size = 14, color = "#6B1E2B" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function SplitMandalaSvg() {
  return (
    <svg className="door-split-mandala" viewBox="0 0 300 300" fill="none" aria-hidden="true">
      <circle cx="150" cy="150" r="140" stroke="#E8D293" strokeWidth="1.4" strokeDasharray="4 5" />
      <circle cx="150" cy="150" r="115" stroke="#C9A24B" strokeWidth="1.2" />
      <circle cx="150" cy="150" r="85" stroke="#E8D293" strokeWidth="1" strokeDasharray="2 4" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <ellipse
          key={deg}
          cx="150"
          cy="52"
          rx="14"
          ry="40"
          stroke="#E8D293"
          strokeWidth="1.1"
          transform={`rotate(${deg} 150 150)`}
        />
      ))}
    </svg>
  );
}

export default function WeddingInvitation() {
  const [lang, setLang] = useState<Lang>("en");
  const [loaderDone, setLoaderDone] = useState(false);
  const [doorState, setDoorState] = useState<"closed" | "opening" | "opened">("closed");
  const [isPlaying, setIsPlaying] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
    arrived: false,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const t = TRANSLATIONS[lang];
  const groomDisplay = lang === "hi" ? "पार्थ" : WEDDING_CONFIG.couple.groomShort;
  const brideDisplay = lang === "hi" ? "मुस्कान" : WEDDING_CONFIG.couple.brideShort;

  useEffect(() => {
    if (doorState !== "opened") {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => document.body.classList.remove("locked");
  }, [doorState]);

  useEffect(() => {
    const minWait = new Promise<void>((res) => setTimeout(res, 2200));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const audioReady = new Promise<void>((res) => {
      const audio = audioRef.current;
      if (!audio || audio.readyState >= 2) return res();
      const timer = setTimeout(res, 1800);
      const done = () => {
        clearTimeout(timer);
        res();
      };
      audio.addEventListener("canplaythrough", done, { once: true });
      audio.addEventListener("error", done, { once: true });
    });

    Promise.all([minWait, fontsReady, audioReady]).then(() => {
      setLoaderDone(true);
    });
  }, []);

  useEffect(() => {
    const target = new Date(WEDDING_CONFIG.countdownTargetISO).getTime();

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setCountdown({ days: "00", hours: "00", minutes: "00", seconds: "00", arrived: true });
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setCountdown({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
        arrived: false,
      });
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 220;
    canvas.height = 202;

    const grad = ctx.createLinearGradient(0, 0, 220, 202);
    grad.addColorStop(0, "#E8D293");
    grad.addColorStop(0.5, "#C9A24B");
    grad.addColorStop(1, "#6B1E2B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 220, 202);

    ctx.fillStyle = "#FFFDF8";
    ctx.font = "600 14px Cinzel, serif";
    ctx.textAlign = "center";
    ctx.fillText(lang === "hi" ? "स्क्रैच करें" : "SCRATCH", 110, 94);
    ctx.font = "italic 16px 'Cormorant Garamond', serif";
    ctx.fillText(lang === "hi" ? "तिथि देखें" : "to reveal", 110, 118);

    let scratching = false;
    let strokes = 0;

    const scratchAt = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
      strokes += 1;
      if (strokes > 12) setDateRevealed(true);
    };

    const onDown = (e: PointerEvent) => {
      scratching = true;
      scratchAt(e.clientX, e.clientY);
    };
    const onMove = (e: PointerEvent) => {
      if (!scratching) return;
      scratchAt(e.clientX, e.clientY);
    };
    const onUp = () => {
      scratching = false;
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [lang]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const count = width < 600 ? 15 : 26;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.5 + Math.random() * 4,
      speedY: 0.45 + Math.random() * 0.75,
      speedX: (Math.random() - 0.5) * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      isSparkle: i % 3 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.3;
        p.angle += p.spin;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (p.isSparkle) {
          ctx.fillStyle = "rgba(201, 162, 75, 0.55)";
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(230, 168, 46, 0.45)";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.15, p.r * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const startAudioWithFade = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        let vol = 0;
        const step = setInterval(() => {
          vol = Math.min(WEDDING_CONFIG.audioVolume, vol + 0.05);
          audio.volume = vol;
          if (vol >= WEDDING_CONFIG.audioVolume) clearInterval(step);
        }, 80);
      })
      .catch(() => setIsPlaying(false));
  };

  const initScrollAnimations = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      });
    });
  };

  const handleOpenInvitation = () => {
    setDoorState("opening");
    const savedMuted = sessionStorage.getItem("wedding_audio_muted") === "true";
    if (!savedMuted) {
      startAudioWithFade();
    } else if (audioRef.current) {
      audioRef.current.muted = true;
      setIsPlaying(false);
    }

    setTimeout(() => {
      setDoorState("opened");
      initScrollAnimations();
    }, 1350);
  };

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused || audio.muted) {
      audio.muted = false;
      sessionStorage.setItem("wedding_audio_muted", "false");
      startAudioWithFade();
    } else {
      audio.muted = true;
      sessionStorage.setItem("wedding_audio_muted", "true");
      setIsPlaying(false);
    }
  };

  const { events, mainVenue } = WEDDING_CONFIG;

  return (
    <>
      {/* Floating Language Toggle (Default: English) */}
      <div className="lang-toggle" role="group" aria-label="Language toggle">
        <button
          type="button"
          className={`lang-btn ${lang === "en" ? "active" : ""}`}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
        >
          EN
        </button>
        <button
          type="button"
          className={`lang-btn ${lang === "hi" ? "active" : ""}`}
          onClick={() => setLang("hi")}
          aria-pressed={lang === "hi"}
        >
          हिंदी
        </button>
      </div>

      {/* 1. TWO-HEARTS MERGING LOADER */}
      <div
        className={`loader-screen ${loaderDone ? "fade-out" : ""}`}
        role="status"
        aria-live="polite"
        aria-label="Loading wedding invitation"
      >
        <div className="text-center px-6">
          <div className="hearts-stage" aria-hidden="true">
            <svg className="heart-svg heart-left" viewBox="0 0 64 64">
              <path d="M32 56 C32 56 8 40 8 22 C8 13 15 7 23 7 C28 7 31 10 32 13 C33 10 36 7 41 7 C49 7 56 13 56 22 C56 40 32 56 32 56 Z" />
            </svg>
            <svg className="heart-svg heart-right" viewBox="0 0 64 64">
              <path d="M32 56 C32 56 8 40 8 22 C8 13 15 7 23 7 C28 7 31 10 32 13 C33 10 36 7 41 7 C49 7 56 13 56 22 C56 40 32 56 32 56 Z" />
            </svg>
            <svg className="heart-svg heart-merged" viewBox="0 0 64 64">
              <path d="M32 56 C32 56 8 40 8 22 C8 13 15 7 23 7 C28 7 31 10 32 13 C33 10 36 7 41 7 C49 7 56 13 56 22 C56 40 32 56 32 56 Z" />
            </svg>
          </div>
          <p className="loader-text">{t.loadingText}</p>
        </div>
      </div>

      {/* 2. CREATIVE CARVED MANDALA DOORS & GOLDEN WAX SEAL ("Tap to Open") */}
      {doorState !== "opened" && (
        <div
          className={`door-overlay ${doorState === "opening" ? "opening" : ""}`}
          aria-modal="true"
          role="dialog"
          aria-label="Open wedding invitation"
        >
          <div className="door-panel door-left" aria-hidden="true">
            <SplitMandalaSvg />
          </div>
          <div className="door-panel door-right" aria-hidden="true">
            <SplitMandalaSvg />
          </div>

          <div className="door-center-seal">
            <div className="flex justify-center mb-3">
              <Image
                src="/assets/ganesha.jpg"
                alt="Lord Ganesha Crest"
                width={84}
                height={84}
                className="rounded-full border-2 border-[#C9A24B] shadow-md object-cover"
                priority
              />
            </div>
            <p className="font-display text-[11px] tracking-[0.2em] uppercase text-[#8C6B23] mb-1">
              {t.ganeshaMantra}
            </p>
            <h1 className="font-dancing text-5xl text-[#6B1E2B] leading-tight">
              {groomDisplay} &amp; {brideDisplay}
            </h1>
            <p className="font-serif-rg text-base tracking-widest text-[#6A4B50] mt-1 mb-5">
              {t.doorDate}
            </p>
            <button className="wax-seal-btn" type="button" onClick={handleOpenInvitation}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#E8D293" aria-hidden="true">
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
              </svg>
              <span>{t.tapToOpen}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#E8D293" aria-hidden="true">
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating Audio Toggle */}
      {doorState !== "closed" && (
        <button
          className={`audio-toggle ${isPlaying ? "playing" : ""}`}
          type="button"
          onClick={handleToggleAudio}
          aria-label="Mute or unmute background music"
          aria-pressed={!isPlaying}
        >
          <span className="eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>{isPlaying ? t.playing : t.muted}</span>
        </button>
      )}
      <audio ref={audioRef} src={WEDDING_CONFIG.audioPath} preload="auto" loop playsInline />

      {/* Floating Marigold Petals & Golden Sparkles */}
      <canvas ref={canvasRef} className="petals-canvas" aria-hidden="true" />

      <main className="min-h-screen">
        {/* SECTION 1: ROYAL HERO */}
        <section
          id="hero"
          className="relative min-h-screen w-full overflow-hidden flex items-center justify-center rg-hero-bg"
        >
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25"
            aria-hidden="true"
          >
            <svg className="hero-mandala-spin w-[min(580px,95vw)] h-[min(580px,95vw)]" viewBox="0 0 400 400">
              <g stroke="#C9A24B" fill="none" strokeWidth="1">
                <circle cx="200" cy="200" r="190" strokeDasharray="4 6" />
                <circle cx="200" cy="200" r="165" />
                <circle cx="200" cy="200" r="130" strokeDasharray="2 4" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <ellipse key={deg} cx="200" cy="70" rx="18" ry="52" transform={`rotate(${deg} 200 200)`} />
                ))}
              </g>
            </svg>
          </div>

          <div className="absolute inset-x-0 top-0 h-24 pointer-events-none z-10" aria-hidden="true">
            <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M0,0 Q150,74 300,12 Q450,74 600,12 Q750,74 900,12 Q1050,74 1200,0"
                fill="none"
                stroke="#C9A24B"
                strokeWidth="1.6"
                strokeDasharray="3 5"
              />
              <g fill="#E6A82E" stroke="#6B1E2B" strokeWidth="1.1">
                <circle cx="150" cy="43" r="5.5" /><circle cx="450" cy="43" r="5.5" />
                <circle cx="750" cy="43" r="5.5" /><circle cx="1050" cy="43" r="5.5" />
              </g>
            </svg>
          </div>

          <div className="relative -top-6 md:-top-10 z-10 flex w-full flex-col items-center justify-center px-6 text-center">
            <div className="mb-3 sway-diya">
              <Image
                src="/assets/ganesha.jpg"
                alt="Lord Ganesha"
                width={94}
                height={94}
                className="rounded-full border-2 border-[#C9A24B] shadow-md object-cover"
                priority
              />
            </div>

            <p
              className="mb-3 font-dancing text-2xl md:text-4xl"
              style={{ color: "#6B1E2B", textShadow: "0 2px 12px rgba(255,255,255,0.65)" }}
            >
              {t.heroSubtitle}
            </p>

            <div className="my-3 flex items-center justify-center gap-3">
              <div className="h-px w-16" style={{ backgroundColor: "rgba(107,30,43,0.4)" }} />
              <HeartIcon size={11} color="#C9A24B" />
              <div className="h-px w-16" style={{ backgroundColor: "rgba(107,30,43,0.4)" }} />
            </div>

            <h1
              className="font-dancing text-6xl leading-none md:text-9xl"
              style={{ color: "#6B1E2B", textShadow: "0 2px 14px rgba(255,255,255,0.75)" }}
            >
              {groomDisplay}
            </h1>

            <p
              className="my-2 font-dancing text-3xl md:text-4xl"
              style={{ color: "#8C6B23", textShadow: "0 2px 10px rgba(255,255,255,0.6)" }}
            >
              &amp;
            </p>

            <h1
              className="font-dancing text-6xl leading-none md:text-9xl"
              style={{ color: "#6B1E2B", textShadow: "0 2px 14px rgba(255,255,255,0.75)" }}
            >
              {brideDisplay}
            </h1>

            <p className="mt-6 font-display text-xs md:text-sm tracking-[0.24em] uppercase text-[#6B1E2B]">
              {t.heroDateCity}
            </p>
          </div>

          <a
            href="#blessings"
            className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-1.5 no-underline"
            aria-label="Scroll to invitation"
          >
            <span className="text-xs uppercase font-bold tracking-[0.26em] text-[#6B1E2B]">{t.scroll}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B1E2B" strokeWidth="2.5">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </section>

        {/* SECTION 2: WELCOME / BLESSINGS */}
        <section id="blessings" className="relative px-6 py-24 md:px-14 md:py-32 rg-welcome-bg">
          <div className="max-w-2xl mx-auto text-center reveal-up">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px w-20" style={{ background: "linear-gradient(to right, transparent, #8C6B23)" }} />
              <HeartIcon size={14} color="#6B1E2B" />
              <div className="h-px w-20" style={{ background: "linear-gradient(to left, transparent, #8C6B23)" }} />
            </div>

            <p className="font-display text-xs tracking-[0.2em] uppercase text-[#8C6B23] mb-4">
              {t.ganeshaMantra}
            </p>

            <p className="font-serif-rg text-2xl md:text-3xl leading-relaxed italic mb-5 text-[#6B1E2B]">
              {t.blessingsLine}
            </p>

            <p className="text-base md:text-lg leading-relaxed text-[#2D161A] mb-5">
              {t.blessingsInviteStart}{" "}
              <strong>{groomDisplay}</strong> &amp; <strong>{brideDisplay}</strong>{" "}
              {t.blessingsInviteEnd}
            </p>

            <p className="font-serif-rg italic text-lg text-[#6B1E2B]">{t.babuQuote}</p>

            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="h-px w-20" style={{ background: "linear-gradient(to right, transparent, #8C6B23)" }} />
              <HeartIcon size={14} color="#6B1E2B" />
              <div className="h-px w-20" style={{ background: "linear-gradient(to left, transparent, #8C6B23)" }} />
            </div>
          </div>
        </section>

        {/* SECTION 3: SCRATCH TO REVEAL & COUNTDOWN */}
        <section id="countdown" className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="reveal-up mb-10">
              <p className="font-display text-sm md:text-base tracking-[0.24em] uppercase text-[#8C6B23] mb-2">
                {t.saveTheDate}
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-[#6B1E2B]">{t.untilPheras}</h2>
              <p className="font-serif-rg italic text-xl md:text-2xl text-[#6A4B50] mt-2">
                {t.scratchBelow}
              </p>
            </div>

            <div className="reveal-up mb-10">
              <div className="royal-card max-w-[380px] mx-auto px-6 py-7 text-center">
                <p className="font-display text-sm md:text-base tracking-[0.22em] uppercase text-[#8C6B23] mb-1.5">
                  {t.youAreInvited}
                </p>
                <p className="font-dancing text-4xl md:text-5xl text-[#6B1E2B] mb-4">
                  {groomDisplay} &amp; {brideDisplay}
                </p>

                <div className="scratch-heart-wrap">
                  <svg className="scratch-heart-border" viewBox="0 0 100 92" aria-hidden="true">
                    <path
                      d="M50 88 C50 88 6 58 6 29 C6 13 18 4 32 4 C41 4 47 9 50 15 C53 9 59 4 68 4 C82 4 94 13 94 29 C94 58 50 88 50 88 Z"
                      fill="#FAF3E3"
                      stroke="#C9A24B"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <div className="scratch-box">
                    <svg width="0" height="0" aria-hidden="true">
                      <defs>
                        <clipPath id="heart-scratch-clip" clipPathUnits="objectBoundingBox">
                          <path d="M0.5,0.956 C0.5,0.956 0.06,0.63 0.06,0.315 C0.06,0.141 0.18,0.043 0.32,0.043 C0.41,0.043 0.47,0.098 0.5,0.163 C0.53,0.098 0.59,0.043 0.68,0.043 C0.82,0.043 0.94,0.141 0.94,0.315 C0.94,0.63 0.5,0.956 0.5,0.956 Z" />
                        </clipPath>
                      </defs>
                    </svg>
                    <p className="font-display text-2xl md:text-3xl font-bold text-[#6B1E2B] tracking-wider leading-tight">
                      {t.dateDayShort}
                      <br />
                      {t.dateYear}
                    </p>
                    <p className="font-serif-rg italic text-base md:text-lg text-[#8C6B23] mt-1">
                      {t.dateWeekday}
                    </p>
                    <canvas
                      ref={scratchCanvasRef}
                      className={`scratch-canvas ${dateRevealed ? "cleared" : ""}`}
                      aria-label={t.scratchHeartPrompt}
                    />
                  </div>
                </div>

                <p className="font-serif-rg italic text-base md:text-lg text-[#6A4B50] mt-3.5">
                  {dateRevealed ? t.revealedCity : t.scratchHeartPrompt}
                </p>
                {!dateRevealed ? (
                  <button
                    type="button"
                    onClick={() => setDateRevealed(true)}
                    className="mt-1 text-xs underline text-[#6B1E2B] cursor-pointer"
                  >
                    {t.tapToReveal}
                  </button>
                ) : null}
              </div>
            </div>

            {!countdown.arrived ? (
              <div className="grid grid-cols-4 gap-3 md:gap-5 max-w-xl mx-auto reveal-up" aria-live="polite">
                {[
                  { label: t.countdownLabels[0], val: countdown.days },
                  { label: t.countdownLabels[1], val: countdown.hours },
                  { label: t.countdownLabels[2], val: countdown.minutes },
                  { label: t.countdownLabels[3], val: countdown.seconds },
                ].map((item) => (
                  <div key={item.label} className="royal-card py-5 px-2 text-center">
                    <span className="block font-display text-2xl md:text-4xl font-semibold text-[#6B1E2B]">
                      {item.val}
                    </span>
                    <span className="block mt-1 font-display text-[11px] tracking-[0.18em] uppercase text-[#8C6B23]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="royal-card max-w-md mx-auto p-8 text-center">
                <h3 className="font-dancing text-5xl text-[#6B1E2B]">{t.todayIsDay}</h3>
                <p className="mt-2 text-[#6A4B50]">{t.todaySub}</p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: THE GROOM & THE BRIDE */}
        <section id="couple" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 reveal-up">
              <p className="font-display text-sm md:text-base tracking-[0.24em] uppercase text-[#8C6B23] mb-2">
                {t.twoSouls}
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-[#6B1E2B]">{t.groomAndBride}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
              {/* Groom Royal Plaque */}
              <article className="couple-plaque text-center reveal-up">
                <div className="couple-plaque-banner" aria-hidden="true" />
                <div className="couple-plaque-avatar">
                  <Image
                    src="/assets/groom.jpg"
                    alt="Groom Portrait"
                    width={152}
                    height={152}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="px-6 pt-4 pb-7">
                  <p className="font-display text-xs font-bold tracking-[0.26em] uppercase text-[#8C6B23] mb-1">
                    ✦ {t.theGroom} ✦
                  </p>
                  <h3 className="font-dancing text-4xl md:text-5xl text-[#6B1E2B] mb-4">
                    {t.groomFull}
                  </h3>

                  <div className="text-center">
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.grandparentsLabel}</span>
                      <p className="lineage-value">{t.groomGrandparents}</p>
                    </div>
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.parentsLabel}</span>
                      <p className="lineage-value">{t.groomParents}</p>
                    </div>
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.residenceLabel}</span>
                      <p className="lineage-value">{t.groomAddress}</p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Bride Royal Plaque */}
              <article className="couple-plaque bride-plaque text-center reveal-up">
                <div className="couple-plaque-banner" aria-hidden="true" />
                <div className="couple-plaque-avatar">
                  <Image
                    src="/assets/bride.jpg"
                    alt="Bride Portrait"
                    width={152}
                    height={152}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="px-6 pt-4 pb-7">
                  <p className="font-display text-xs font-bold tracking-[0.26em] uppercase text-[#8C6B23] mb-1">
                    ✦ {t.theBride} ✦
                  </p>
                  <h3 className="font-dancing text-4xl md:text-5xl text-[#6B1E2B] mb-4">
                    {t.brideFull}
                  </h3>

                  <div className="text-center">
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.grandparentsLabel}</span>
                      <p className="lineage-value">{t.brideGrandparents}</p>
                    </div>
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.parentsLabel}</span>
                      <p className="lineage-value">{t.brideParents}</p>
                    </div>
                    <div className="couple-plaque-row">
                      <span className="lineage-label">{t.residenceLabel}</span>
                      <p className="lineage-value">{t.brideAddress}</p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 5: CREATIVE JHAROKHA EVENT CARDS TIMELINE */}
        <section id="events" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14 reveal-up">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-[#8C6B23] mb-2">
                {t.programTimeline}
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#6B1E2B]">{t.auspiciousCeremonies}</h2>
              <p className="font-serif-rg italic text-lg text-[#6A4B50] mt-1">{t.joinUs}</p>
            </div>

            <div className="relative flex flex-col gap-12 rg-timeline">
              {events.map((ev, idx) => {
                const evT = t.events[ev.id];
                return (
                  <article
                    key={ev.id}
                    className={`relative w-full md:w-[46%] reveal-up ${
                      idx % 2 === 0 ? "md:self-start" : "md:self-end"
                    }`}
                  >
                    <div className="event-royal-card text-center">
                      {/* Top Artwork Arch Showcase */}
                      <div className="event-artwork-frame">
                        <Image
                          src={ev.illustration}
                          alt={`${evT.name} illustration`}
                          width={220}
                          height={220}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="event-date-float">
                          <span className="event-date-ribbon" style={{ backgroundColor: ev.accentColor }}>
                            <span>{evT.dayBadge} {evT.monthBadge}</span>
                            <span>•</span>
                            <span>{evT.weekday}</span>
                          </span>
                        </div>
                      </div>

                      {/* Event Title & Ornamental Divider */}
                      <h3 className="font-display text-2xl font-semibold text-[#6B1E2B] mt-6 mb-2">
                        {evT.name}
                      </h3>

                      <div className="flex items-center justify-center gap-2.5 mb-5" aria-hidden="true">
                        <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9A24B]" />
                        <span className="text-[#C9A24B] text-xs">✦</span>
                        <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9A24B]" />
                      </div>

                      {/* Structured Date & Time Pills */}
                      <div className="space-y-2.5 text-center">
                        <div className="event-detail-pill">
                          <span className="event-detail-label">{t.dateLabel}</span>
                          <p className="event-detail-value">{evT.date}</p>
                        </div>
                        <div className="event-detail-pill">
                          <span className="event-detail-label">{t.timeLabel}</span>
                          <p className="event-detail-value">{evT.time}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: VENUE & DIRECTIONS */}
        <section id="venue" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 reveal-up">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-[#8C6B23] mb-2">
                {t.whereWeGather}
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#6B1E2B]">{t.venueDirections}</h2>
            </div>

            <div className="royal-card p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center reveal-up">
              <div>
                <h3 className="font-display text-2xl text-[#6B1E2B] mb-2">{t.mainVenueName}</h3>
                <p className="text-[#2D161A] mb-6">{t.mainVenueAddress}</p>
                <a
                  href={mainVenue.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-rg-primary"
                >
                  {t.getDirections}
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#C9A24B]">
                <iframe
                  title="Wedding Venue Location Map"
                  src={mainVenue.embedUrl}
                  className="w-full h-72 border-0 block"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: FAMILIES */}
        <section id="family" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 reveal-up">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-[#8C6B23] mb-2">
                {t.withWarmth}
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-[#6B1E2B]">{t.withLoveFamilies}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 reveal-up">
              {t.families.map((fam) => (
                <div key={fam.heading} className="royal-card p-6 text-center">
                  <h3 className="font-display text-base font-semibold text-[#8C6B23] mb-3">{fam.heading}</h3>
                  <ul className="space-y-1 text-[#2D161A]">
                    {fam.names.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 9: FOOTER (Deep Royal Maroon & Gold) */}
      <footer
        className="text-center py-14 px-6 border-t-2 border-[#C9A24B]"
        style={{ backgroundColor: "#541420", color: "#FFF8EC" }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-3" aria-hidden="true">
            <HeartIcon size={24} color="#E8D293" />
          </div>
          <h2 className="font-dancing text-4xl md:text-5xl text-[#E8D293]">{t.footerHeading}</h2>
          <p className="mt-3 text-xs tracking-widest uppercase opacity-85">{t.footerCopy}</p>
        </div>
      </footer>
    </>
  );
}
