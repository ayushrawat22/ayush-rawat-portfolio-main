"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Project = {
  title: string;
  category: string;
  stack: string[];
  description: string;
  impact: string[];
  logo?: string; // file in public/assets/logos; falls back to the emoji
  emoji: string;
  color: string;
};

const projects: Project[] = [
  {
    title: "MG Motor & Select",
    category: "Backend · APIs & Leads",
    stack: ["AWS Lambda", "API Gateway", "Amazon RDS (MySQL)", "Node.js"],
    description:
      "Backend for the MG Motor and Select customer flows (KMI, test drive, digital KMI, third-party forms), plus APIs for test drives, car recommendations and on-road price. Every lead is also stored in our own database. Built on 10+ Lambda functions with shared layers, stage variables and authenticated APIs.",
    impact: [
      "5+ launches supported: Majestor, Tomahawk (PHEV & EV), IM6",
      "Facebook webhook & Conversions API pipelines with dealer / sales-unit code checks before saving leads",
    ],
    logo: "/assets/logos/mg.png",
    emoji: "🚗",
    color: "bg-pink",
  },
  {
    title: "JSW Motors",
    category: "Car Launch Backend",
    stack: ["AWS Lambda", "REST APIs", "MySQL"],
    description:
      "Helped launch the new Jetour Combat on the official JSW Motors website, maintaining the backend APIs for bidding and test drive bookings.",
    impact: ["Helped successfully launch the new car on the official website"],
    logo: "/assets/logos/jsw.png",
    emoji: "🚙",
    color: "bg-mint",
  },
  {
    title: "Swiftex",
    category: "Initial Backend Setup",
    stack: ["Node.js", "AWS Lambda", "APIs"],
    description:
      "Worked on the initial backend setup, including sending leads to the AI calling bot and receiving the opportunities back, and helped integrate Swiftex as a vendor for MG Motor.",
    impact: ["Leads out to the AI calling bot, opportunities back in", "Swiftex integrated as a vendor for MG Motor"],
    logo: "/assets/logos/swiftex.svg",
    emoji: "📞",
    color: "bg-yellow",
  },
  {
    title: "Reporting Dashboard",
    category: "Automation & Reconciliation",
    stack: ["React", "Netlify Functions", "BigQuery", "SQL", "Adobe Analytics"],
    description:
      "Built and automated a dashboard combining lead-to-booked data from multiple tables, sources and webhooks, with configurable filters and model-rollup Excel exports.",
    impact: [
      "Cut 1 to 2 days of manual reporting per cycle",
      "Reconciled monthly lead counts across 5+ sources to find missing records",
    ],
    emoji: "📊",
    color: "bg-blue",
  },
];

function TiltImage({ logo, emoji, alt }: { logo?: string; emoji: string; alt: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 200, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 15 });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="brut relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-white md:aspect-auto md:h-full"
    >
      {logo ? (
        <Image src={logo} alt={alt} width={96} height={96} className="h-24 w-24 object-contain" unoptimized />
      ) : (
        <span className="text-9xl" role="img" aria-label={alt}>
          {emoji}
        </span>
      )}
    </motion.div>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const wraps = gsap.utils.toArray<HTMLElement>(".card-wrap");
      wraps.forEach((wrap, i) => {
        gsap.from(wrap.querySelector(".card"), {
          rotate: i % 2 ? 7 : -7,
          y: 120,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top bottom", end: "top 40%", scrub: true },
        });
        const next = wraps[i + 1];
        if (!next) return;
        // Card shrinks and tilts back as the next one slides over it
        gsap.to(wrap, {
          scale: 0.88,
          rotate: i % 2 ? 3 : -3,
          filter: "brightness(0.8)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="px-4 py-32 md:px-10 md:py-40">
      <div className="mx-auto mb-20 max-w-6xl text-center">
        <p className="brut-sm mb-6 inline-block rounded-full bg-white px-4 py-1 font-display text-sm font-semibold">Client platforms</p>
        <h2 className="font-display text-[clamp(2.5rem,13vw,3.75rem)] leading-[0.9] font-extrabold tracking-tight md:text-8xl">
          What I&apos;ve <span className="text-pink [-webkit-text-stroke:3px_var(--ink)]">shipped</span> 🛠
        </h2>
      </div>

      <div className="mx-auto max-w-6xl">
        {projects.map((p, i) => (
          <div key={p.title} className="card-wrap stack-card mb-[8vh] md:mb-[12vh] origin-top last:mb-0" style={{ top: `calc(5.5rem + ${i * 14}px)` }}>
            <article
              className={`card brut grid gap-8 rounded-[2rem] p-4 sm:p-6 md:min-h-[72vh] md:grid-cols-2 md:p-10 ${p.color}`}
            >
              <div className="flex flex-col">
                <div className="mb-6 flex items-center gap-3">
                  <span className="brut-sm flex h-12 w-12 items-center justify-center rounded-full bg-white font-display text-xl font-extrabold">
                    {i + 1}
                  </span>
                  <span className="brut-sm rounded-full bg-white px-3 py-1 text-sm font-semibold">{p.category}</span>
                </div>
                <h3 className="mb-4 font-display text-[clamp(1.75rem,9vw,3rem)] leading-[0.9] font-extrabold tracking-tight break-words md:text-5xl lg:text-6xl xl:text-7xl">{p.title}</h3>
                <p className="mb-6 text-lg leading-relaxed">{p.description}</p>
                <ul className="mb-6 space-y-2">
                  {p.impact.map((item) => (
                    <li key={item} className="flex gap-2 font-semibold">
                      <span>⚡</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-full border-2 border-ink bg-white/60 px-3 py-0.5 text-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <TiltImage logo={p.logo} emoji={p.emoji} alt={`${p.title} logo`} />
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
