"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

const facts = ["📍 Sector 135, Noida", "💼 SWE L1 @ Axeno Consulting", "🎓 B.Tech CSE '26 · 8.19 CGPA", "🚗 MG · JSW · Swiftex"];

const skills = [
  { name: "AWS Lambda", color: "bg-orange" },
  { name: "API Gateway", color: "bg-white" },
  { name: "Amazon RDS", color: "bg-blue text-white" },
  { name: "Node.js", color: "bg-mint" },
  { name: "MySQL", color: "bg-purple" },
  { name: "CloudWatch", color: "bg-pink" },
  { name: "S3", color: "bg-orange" },
  { name: "EventBridge", color: "bg-white" },
  { name: "BigQuery", color: "bg-blue text-white" },
  { name: "Webhooks", color: "bg-mint" },
  { name: "Meta CAPI", color: "bg-pink" },
  { name: "React", color: "bg-purple" },
  { name: "AEM", color: "bg-white" },
  { name: "Python", color: "bg-mint" },
  { name: "Git", color: "bg-yellow" },
];

// Hand-drawn loop scribbled around a phrase as it scrolls into view
function Scribble({ children, color = "stroke-pink" }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible" aria-hidden>
        <path
          className={`scribble ${color}`}
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          d="M150 8 C90 0 20 6 8 28 C-2 48 60 58 110 55 C170 52 198 40 194 24 C190 10 150 4 112 6"
        />
      </svg>
    </span>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Yellow floods the screen from the top as you arrive
      gsap.fromTo(
        ".about-bg",
        { clipPath: "circle(0% at 50% 0%)" },
        { clipPath: "circle(150% at 50% 0%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: true } }
      );

      // Photo gets slapped on like a sticker
      gsap.from(".photo", {
        scale: 2.4,
        rotate: -30,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(2.5)",
        scrollTrigger: { trigger: ".photo", start: "top 75%" },
      });

      gsap.utils.toArray<SVGPathElement>(".scribble").forEach((p) => {
        gsap.from(p, { drawSVG: 0, duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 75%" } });
      });

      gsap.from(".fact", {
        scale: 0,
        rotate: () => gsap.utils.random(-30, 30),
        stagger: 0.08,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".facts", start: "top 85%" },
      });

      gsap.from(".skill", {
        y: -200,
        rotate: () => gsap.utils.random(-90, 90),
        opacity: 0,
        stagger: { each: 0.05, from: "random" },
        duration: 1.1,
        ease: "bounce.out",
        scrollTrigger: { trigger: ".skills", start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative overflow-x-clip px-4 py-32 md:px-10 md:py-40">
      <div className="about-bg absolute inset-0 bg-yellow" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="photo relative mx-auto w-full max-w-sm rotate-[-4deg]">
          <span className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 rotate-3 bg-white/70 border-2 border-ink/20" aria-hidden />
          <div className="brut rounded-3xl bg-white p-3 pb-14 transition-transform duration-300 hover:rotate-6 hover:scale-105">
            <div className="relative aspect-square overflow-hidden rounded-2xl border-[3px] border-ink">
              <Image src="/assets/profile.jpeg" alt="Portrait of Ayush Rawat" fill className="object-cover object-top" unoptimized />
            </div>
            <p className="absolute bottom-3 left-0 right-0 text-center font-display text-2xl font-bold">that&apos;s me!</p>
          </div>
        </div>

        <div>
          <p className="brut-sm mb-6 inline-block rounded-full bg-white px-4 py-1 font-display text-sm font-semibold">About me</p>
          <h2 className="mb-8 font-display text-[clamp(1.75rem,9vw,3rem)] leading-[0.95] md:text-7xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight md:text-7xl">
            Backend for <Scribble>lead management.</Scribble>
          </h2>
          <div className="space-y-5 text-lg leading-relaxed md:text-xl">
            <p>
              I&apos;m a <Scribble color="stroke-blue">backend engineer</Scribble> working with AWS Lambda, Node.js and
              MySQL. At MG Motor, I work on the backend behind customer flows such as KMI, test drive and digital KMI,
              and on leads coming in from third-party vendors like Meta Forms and Google Ads.
            </p>
            <p>
              My work goes beyond leads: I&apos;ve built APIs for test drives, car recommendations, on-road price and
              more. We also store every lead in our own database, so we can always show exactly what was received.
            </p>
            <p>
              At JSW Motors, I helped launch a new car on the official JSW website. At Swiftex, I worked on sending
              leads to the AI calling bot and receiving the opportunities back, and helped integrate Swiftex as a
              vendor for MG Motor.
            </p>
          </div>
          <div className="facts mt-8 flex flex-wrap gap-3">
            {facts.map((f) => (
              <span key={f} className="fact brut-sm rounded-full bg-white px-4 py-2 font-display font-semibold">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-28 max-w-6xl text-center">
        <h3 className="mb-10 font-display text-3xl font-extrabold md:text-5xl">My toolbox 🧰</h3>
        <div className="skills flex flex-wrap justify-center gap-4">
          {skills.map((s, i) => (
            <span
              key={s.name}
              style={{ rotate: `${(i % 3) * 3 - 3}deg` }}
              className={`skill brut-sm rounded-2xl px-4 py-2 font-display text-lg font-bold transition-transform hover:-translate-y-2 sm:px-5 sm:py-3 sm:text-xl md:text-2xl ${s.color}`}
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
