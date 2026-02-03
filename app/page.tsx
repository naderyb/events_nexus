"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import type { FormEvent, RefObject } from "react";
import Image from "next/image";

// ============================================================================
// TYPES & CONSTANTS
// ============================================================================

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  studyPlace: string;
  classe: string;
  classeOther: string;
  motivation: string;
  extra: string;
};

const EVENT_DATE = new Date("2026-02-10T09:00:00+01:00");

const CLASSE_OPTIONS = [
  "LMK1",
  "LAC2",
  "LAC3",
  "LMI1",
  "LMI2",
  "LMI3",
  "LCF1",
  "LCF2",
  "M1",
  "M2",
  "Autre",
];

const PROGRAM_ITEMS = [
  {
    icon: "🏢",
    title: "Visite des locaux",
    desc: "Tour complet des bureaux et espaces tech",
  },
  {
    icon: "💼",
    title: "Rencontre équipes",
    desc: "Échanges avec consultants SAP & développeurs",
  },
  {
    icon: "🎯",
    title: "Présentation projets",
    desc: "Découverte de cas clients et solutions",
  },
  {
    icon: "💡",
    title: "Session Q&A",
    desc: "Recrutement, stages, et conseils carrière",
  },
];

// ============================================================================
// HOOKS
// ============================================================================

// scroll animation hook
function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(): [
  RefObject<T>,
  boolean,
] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  return [ref, visible];
}

function useCountdown(target: Date): Countdown {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(target.getTime() - Date.now());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [target]);

  return useMemo(() => {
    if (remaining === null)
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const total = Math.max(0, remaining);
    return {
      days: Math.floor(total / (1000 * 60 * 60 * 24)),
      hours: Math.floor((total / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((total / (1000 * 60)) % 60),
      seconds: Math.floor((total / 1000) % 60),
    };
  }, [remaining]);
}

// ============================================================================
// STYLES
// ============================================================================

const styles = `

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --cmc-blue: #0066CC;
    --cmc-dark: #001a3d;
    --nexus-purple: #7c3aed;
    --nexus-cyan: #06b6d4;
    --accent-pink: #ec4899;
    --gradient-1: linear-gradient(135deg, #0066CC 0%, #7c3aed 100%);
    --gradient-2: linear-gradient(135deg, #06b6d4 0%, #7c3aed 50%, #ec4899 100%);
  }

  body {
    font-family: 'Inter', sans-serif;
    background: #0a0a0f;
    color: #e5e7eb;
    overflow-x: hidden;
  }

  .space-grotesk {
    font-family: 'Space Grotesk', sans-serif;
  }

  /* Animated gradient mesh background */
  .gradient-mesh {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0, 102, 204, 0.15) 0%, transparent 60%),
      radial-gradient(circle at 80% 50%, rgba(124, 58, 237, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 20% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }

  /* Subtle grid overlay */
  .grid-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 1;
  }

  /* Floating particles */
  @keyframes float {
    0%, 100% { transform: translateY(0px) translateX(0px); }
    33% { transform: translateY(-20px) translateX(10px); }
    66% { transform: translateY(-10px) translateX(-10px); }
  }

  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    animation: float 8s ease-in-out infinite;
  }

  .particle:nth-child(1) { top: 20%; left: 10%; animation-delay: 0s; }
  .particle:nth-child(2) { top: 60%; left: 80%; animation-delay: 2s; }
  .particle:nth-child(3) { top: 40%; left: 30%; animation-delay: 4s; }
  .particle:nth-child(4) { top: 80%; left: 60%; animation-delay: 1s; }
  .particle:nth-child(5) { top: 10%; left: 70%; animation-delay: 3s; }

  /* Glass morphism */
  .glass {
    background: rgba(20, 20, 31, 0.7);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .glass-strong {
    background: rgba(20, 20, 31, 0.85);
    backdrop-filter: blur(30px);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  /* Glow effects */
  .glow-cmc {
    box-shadow: 0 0 30px rgba(0, 102, 204, 0.3);
  }

  .glow-nexus {
    box-shadow: 0 0 30px rgba(124, 58, 237, 0.3);
  }

  .text-glow {
    text-shadow: 0 0 20px currentColor;
  }

  /* Shimmer effect */
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }

  .shimmer {
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.1),
      transparent
    );
    background-size: 1000px 100%;
    animation: shimmer 3s infinite;
  }

  /* Fade in animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .fade-in {
    animation: fadeInUp 0.8s ease-out forwards;
  }

  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.2s; opacity: 0; }
  .delay-3 { animation-delay: 0.3s; opacity: 0; }
  .delay-4 { animation-delay: 0.4s; opacity: 0; }
  .delay-5 { animation-delay: 0.5s; opacity: 0; }

  /* Hover effects */
  .hover-lift {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }

  /* Gradient text */
  .gradient-text {
    background: var(--gradient-2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Badge styles */
  .badge {
    position: relative;
    overflow: hidden;
  }

  .badge::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s;
  }

  .badge:hover::before {
    left: 100%;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: #0a0a0f;
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--cmc-blue), var(--nexus-purple));
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #0052a3, #6d28d9);
  }

  /* Scroll reveal animations */
  .sa {
    opacity: 0;
    transform: translateY(28px);
    transition:
      opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: opacity, transform;
  }

  .sa-fade-up {}

  .sa-slide-left {
    transform: translateX(32px);
  }

  .sa-slide-right {
    transform: translateX(-32px);
  }

  .sa-scale {
    transform: scale(0.97);
  }

  .sa-visible {
    opacity: 1;
    transform: translateY(0) translateX(0) scale(1);
  }

  .sa-delay-1 { transition-delay: 0.05s; }
  .sa-delay-2 { transition-delay: 0.12s; }
  .sa-delay-3 { transition-delay: 0.18s; }
  .sa-delay-4 { transition-delay: 0.24s; }
  .sa-delay-5 { transition-delay: 0.32s; }

  /* Live badge pulse */
  @keyframes pulseRing {
    0% {
      transform: scale(0.9);
      opacity: 0.9;
    }
    70% {
      transform: scale(1.6);
      opacity: 0;
    }
    100% {
      transform: scale(1.6);
      opacity: 0;
    }
  }

  .live-indicator {
    position: relative;
    width: 10px;
    height: 10px;
  }

  .live-indicator-dot {
    position: absolute;
    inset: 0;
    border-radius: 9999px;
    background: #22c55e;
  }

  .live-indicator-ring {
    position: absolute;
    inset: -4px;
    border-radius: 9999px;
    border: 1px solid rgba(34, 197, 94, 0.7);
    animation: pulseRing 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  /* Moving arrow for inscription hint */
  @keyframes arrowBounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }

  .arrow-indicator {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #9ca3af;
  }

  .arrow-icon {
    font-size: 14px;
  }

  .arrow-bounce {
    animation: arrowBounce 1.4s ease-in-out infinite;
  }

  /* Big main CTA styles */
  @keyframes ctaFloat {
    0%, 100% {
      transform: translateY(0);
      box-shadow: 0 0 0 rgba(236, 72, 153, 0.0);
    }
    50% {
      transform: translateY(-4px);
      box-shadow:
        0 18px 45px rgba(15, 23, 42, 0.7),
        0 0 25px rgba(236, 72, 153, 0.35);
    }
  }

  .cta-main {
    position: relative;
    overflow: hidden;
    border-radius: 9999px;
    animation: ctaFloat 3.8s ease-in-out infinite;
  }

  .cta-main::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(255,255,255,0.15), transparent, rgba(255,255,255,0.15));
    opacity: 0;
    transform: translateX(-100%);
    transition: opacity 0.4s ease, transform 0.6s ease;
  }

  .cta-main:hover::before {
    opacity: 1;
    transform: translateX(100%);
  }
`;

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Page() {
  const countdown = useCountdown(EVENT_DATE);

  // scroll animation refs
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>();
  const [heroRef, heroVisible] = useScrollAnimation<HTMLElement>();
  const [topGridRef, topGridVisible] = useScrollAnimation<HTMLElement>();
  const [programRef, programVisible] = useScrollAnimation<HTMLElement>();
  const [whyRef, whyVisible] = useScrollAnimation<HTMLElement>();
  const [
    ,/* finalCtaRef */
    /* finalCtaVisible */
  ] = useScrollAnimation<HTMLElement>(); // optional, kept for future if needed

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    studyPlace: "",
    classe: "",
    classeOther: "",
    motivation: "",
    extra: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    const {
      fullName,
      email,
      phone,
      studyPlace,
      classe,
      classeOther,
      motivation,
      extra,
    } = formData;

    if (
      !fullName ||
      !email ||
      !phone ||
      !studyPlace ||
      !classe ||
      !motivation
    ) {
      setError("Merci de remplir tous les champs obligatoires marqués par *");
      return;
    }

    if (classe === "Autre" && !classeOther.trim()) {
      setError("Merci de préciser ta classe");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          studyPlace,
          classe,
          classeOther,
          motivation,
          extra,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error ||
            "Une erreur est survenue lors de l'envoi de ta candidature.",
        );
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setSubmitted(true);

      setTimeout(() => {
        setIsFormOpen(false);
        setSubmitted(false);
      }, 2000);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        studyPlace: "",
        classe: "",
        classeOther: "",
        motivation: "",
        extra: "",
      });
    } catch (err) {
      console.error(err);
      setError(
        "Impossible de contacter le serveur. Vérifie ta connexion et réessaie.",
      );
      setIsSubmitting(false);
    }
  };

  const updateField =
    (field: keyof FormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* Background layers */}
      <div className="gradient-mesh" />
      <div className="grid-overlay" />
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <main className="min-h-screen relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          {/* HEADER */}
          <header
            ref={headerRef}
            className={`glass rounded-2xl p-4 sm:p-6 mb-10 sm:mb-14 sa sa-fade-up sa-delay-1 ${
              headerVisible ? "sa-visible" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                {/* Nexus Badge */}
                <div className="relative">
                  <Image
                    src="/logo_nexus_blanc.png"
                    alt="Nexus Club"
                    width={80}
                    height={40}
                  ></Image>
                </div>

                <div>
                  <h1 className="text-sm sm:text-base font-bold space-grotesk">
                    <span className="text-purple-400">Nexus Club</span>
                    <span className="text-gray-500 mx-2">×</span>
                    <span className="text-blue-400">CMC Algérie</span>
                  </h1>
                  <p className="text-xs text-gray-500 mt-1">
                    Sortie entreprise • Février 2026
                  </p>
                </div>
              </div>

              {/* CMC Logo */}
              <div>
                <Image
                  src="/cmc.png"
                  alt="CMC Algérie"
                  width={100}
                  height={40}
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </header>

          {/* HERO */}
          <section
            ref={heroRef}
            className={`sa sa-fade-up sa-delay-2 ${
              heroVisible ? "sa-visible" : ""
            }`}
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <div className="live-indicator">
                <span className="live-indicator-ring" />
                <span className="live-indicator-dot" />
              </div>
              <span className="text-xs font-medium text-gray-300">
                Event en direct
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black space-grotesk mb-6 leading-tight text-center sm:text-left">
              Inside <span className="gradient-text">CMC Algérie</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mb-6 sm:mb-8 text-center sm:text-left">
              Une immersion exclusive chez{" "}
              <span className="text-blue-400 font-semibold">CMC Algérie</span>,
              leader de la transformation digitale et partenaire Gold SAP.
              Découvre les coulisses d&apos;une ESN qui accompagne les plus
              grandes entreprises algériennes.
            </p>

            <div className="flex flex-wrap gap-2 mb-6 sm:mb-8 justify-center sm:justify-start">
              <span className="badge glass rounded-full px-4 py-2 text-xs font-medium text-blue-400 border border-blue-400/30">
                📍 CMC Algérie • Alger
              </span>
              <span className="badge glass rounded-full px-4 py-2 text-xs font-medium text-purple-400 border border-purple-400/30">
                📅 10 Février 2026
              </span>
              <span className="badge glass rounded-full px-4 py-2 text-xs font-medium text-pink-400 border border-pink-400/30">
                ⚡ Places limitées
              </span>
            </div>

            {/* Arrow hint + big centered CTA */}
            <div className="mt-4 flex flex-col items-center gap-3">
              <div className="arrow-indicator">
                <span>Inscriptions</span>
                <span className="arrow-icon arrow-bounce">⬇</span>
              </div>
            </div>
          </section>

          {/* ABOUT + COUNTDOWN */}
          <section
            ref={topGridRef}
            className={`mt-12 lg:mt-16 grid lg:grid-cols-2 gap-8 lg:gap-10 sa sa-fade-up sa-delay-3 ${
              topGridVisible ? "sa-visible" : ""
            }`}
          >
            {/* About CMC with stats (left) */}
            <div className="glass-strong rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-lg">🎯</span>
                </div>
                <h3 className="text-xl font-bold space-grotesk">
                  À propos de CMC
                </h3>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                <span className="text-blue-400 font-semibold">CMC</span> est une
                Entreprise de Services du Numérique (ESN) fondée en 2003,
                partenaire Gold SAP et Innovation Partner africain. Avec plus de
                20 ans d&apos;expérience et 80+ projets d&apos;implémentation,
                CMC accompagne les entreprises algériennes dans leur
                transformation digitale à travers des solutions SAP, du
                développement sur mesure, et du consulting IT.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-[11px] text-gray-300">
                <div className="glass rounded-xl p-3 hover-lift">
                  <div className="space-grotesk text-lg font-bold text-blue-400">
                    20+
                  </div>
                  <div className="mt-1 text-[10px] text-gray-400">
                    années
                    <br />
                    d&apos;expérience
                  </div>
                </div>
                <div className="glass rounded-xl p-3 hover-lift">
                  <div className="space-grotesk text-lg font-bold text-purple-400">
                    80+
                  </div>
                  <div className="mt-1 text-[10px] text-gray-400">
                    projets
                    <br />
                    réalisés
                  </div>
                </div>
                <div className="glass rounded-xl p-3 hover-lift">
                  <div className="space-grotesk text-lg font-bold text-yellow-400">
                    Gold
                  </div>
                  <div className="mt-1 text-[10px] text-gray-400">
                    Partner
                    <br />
                    SAP
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown (right) */}
            <div className="glass-strong rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-600 to-cyan-600 flex items-center justify-center">
                  <span className="text-sm">⏱️</span>
                </div>
                <h3 className="text-lg font-bold space-grotesk">
                  Compte à rebours
                </h3>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-6">
                {[
                  { label: "Jours", value: countdown.days },
                  { label: "Heures", value: countdown.hours },
                  { label: "Min", value: countdown.minutes },
                  { label: "Sec", value: countdown.seconds },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="glass rounded-xl p-3 sm:p-4 mb-2 hover-lift">
                      <div className="text-2xl sm:text-3xl font-black space-grotesk gradient-text">
                        {item.value.toString().padStart(2, "0")}
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-blue-400">▸</span>
                  <span>
                    Date: <span className="text-gray-200">10 Février 2026</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">▸</span>
                  <span>
                    Heure: <span className="text-gray-200">09:00 AM</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-pink-400">▸</span>
                  <span>
                    Lieu: <span className="text-gray-200">CMC Algérie HQ</span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* PROGRAMME */}
          <section
            ref={programRef}
            className={`mt-12 lg:mt-16 sa sa-fade-up sa-delay-3 ${
              programVisible ? "sa-visible" : ""
            }`}
          >
            <div className="glass-strong rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-lg">🎯</span>
                </div>
                <h3 className="text-xl font-bold space-grotesk">
                  Programme de la sortie
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {PROGRAM_ITEMS.map((item, i) => (
                  <div
                    key={i}
                    className="glass rounded-xl p-4 hover-lift cursor-pointer group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="text-sm font-semibold mb-1 group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* POURQUOI PARTICIPER */}
          <section
            ref={whyRef}
            className={`mt-12 lg:mt-16 sa sa-scale sa-delay-4 ${
              whyVisible ? "sa-visible" : ""
            }`}
          >
            <div className="glass-strong rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold space-grotesk mb-4">
                Pourquoi participer ?
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>
                    Découvrir les métiers du consulting SAP et de l'IT
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>
                    Rencontrer des consultants et développeurs expérimentés
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Comprendre les process de transformation digitale</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Explorer les opportunités de stage et d'emploi</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Élargir ton réseau professionnel dans la tech</span>
                </li>
              </ul>
            </div>
          </section>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center gap-6 text-center">
          <button
            onClick={() => setIsFormOpen(true)}
            className="cta-main bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-semibold px-8 sm:px-10 py-4 sm:py-5 rounded-full flex items-center justify-center gap-3 text-sm sm:text-lg hover-lift"
          >
            <span className="hidden sm:inline text-xl">🚀</span>
            <span>Je m&apos;inscris à la sortie avec Nexus Club</span>
          </button>
          <p className="text-[11px] text-gray-500 text-center max-w-md">
            Ta motivation sera prise en compte pour la sélection. Les places
            sont vraiment limitées, prends le temps de bien remplir le
            formulaire.
          </p>
        </div>

        {/* FOOTER */}
        <footer className="border-t border-white/5 mt-10 py-6 text-[11px] text-gray-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© 2026 Nexus Club. Sortie organisée chez CMC Algérie.</span>
            <span>Contact : nexus.club · Sélection sur motivation.</span>
          </div>
        </footer>

        {/* Registration Modal */}
        {isFormOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-4 py-8 overflow-y-auto"
            onClick={() => !isSubmitting && setIsFormOpen(false)}
          >
            <div
              className="w-full max-w-2xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="glass-strong rounded-2xl p-6 sm:p-8 relative border-2 border-purple-500/30">
                {/* Close */}
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="absolute right-4 top-4 w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/20 transition-all"
                  disabled={isSubmitting}
                >
                  ✕
                </button>

                {/* Header */}
                <div className="mb-8 pr-12">
                  <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 mb-4">
                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                    <span className="text-xs text-purple-400 font-medium">
                      Formulaire d'inscription
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black space-grotesk mb-3">
                    Rejoins l'événement
                  </h2>
                  <p className="text-sm text-gray-400">
                    Remplis ce formulaire pour postuler. Les places sont{" "}
                    <span className="text-pink-400 font-semibold">
                      très limitées
                    </span>{" "}
                    et la sélection se fera en fonction de ta motivation.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                      Nom complet <span className="text-pink-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={updateField("fullName")}
                      className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                      placeholder="Ex: Younes Nader"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                        Email <span className="text-pink-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={updateField("email")}
                        className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                        placeholder="nom@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                        Téléphone <span className="text-pink-400">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={updateField("phone")}
                        className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                        placeholder="+213..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                      Université / École{" "}
                      <span className="text-pink-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.studyPlace}
                      onChange={updateField("studyPlace")}
                      className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                      placeholder="Nom de ton établissement"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                      Classe <span className="text-pink-400">*</span>
                    </label>
                    <select
                      value={formData.classe}
                      onChange={updateField("classe")}
                      className="w-full glass rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                    >
                      <option value="">Sélectionne ta classe</option>
                      {CLASSE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {formData.classe === "Autre" && (
                      <input
                        type="text"
                        value={formData.classeOther}
                        onChange={updateField("classeOther")}
                        className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all mt-2"
                        placeholder="Précise ta classe..."
                      />
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                      Motivation <span className="text-pink-400">*</span>
                    </label>
                    <textarea
                      value={formData.motivation}
                      onChange={updateField("motivation")}
                      rows={5}
                      className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                      placeholder="Pourquoi tu veux participer à cette sortie ? Qu'est-ce qui t'intéresse chez CMC Algérie ? Sois authentique et précis..."
                    />
                    <p className="text-xs text-pink-400 flex items-center gap-2">
                      <span>⚡</span>
                      <span>
                        Cette section est déterminante pour ta sélection
                      </span>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wide">
                      Informations additionnelles (optionnel)
                    </label>
                    <textarea
                      value={formData.extra}
                      onChange={updateField("extra")}
                      rows={3}
                      className="w-full glass rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                      placeholder="Questions, contraintes horaires, centres d'intérêt..."
                    />
                  </div>

                  {error && (
                    <div className="glass-strong rounded-lg p-4 border border-red-500/50">
                      <p className="text-sm text-red-400 flex items-center gap-2">
                        <span>⚠</span>
                        <span>{error}</span>
                      </p>
                    </div>
                  )}

                  {submitted && (
                    <div className="glass-strong rounded-lg p-4 border border-green-500/50">
                      <p className="text-sm text-green-400 flex items-center gap-2">
                        <span>✓</span>
                        <span>
                          Candidature envoyée ! Tu seras contacté(e) si tu es
                          sélectionné(e).
                        </span>
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold py-4 rounded-lg hover-lift disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                  >
                    <div className="shimmer absolute inset-0" />
                    <span className="relative flex items-center justify-center gap-2">
                      {isSubmitting && (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      )}
                      {isSubmitting
                        ? "Envoi en cours..."
                        : "Envoyer ma candidature"}
                    </span>
                  </button>

                  <p className="text-[10px] text-center text-gray-500">
                    Tes informations sont utilisées uniquement pour la gestion
                    de cet événement
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
