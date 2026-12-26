"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const milestones = [
  {
    emoji: "📘",
    period: "Class 10th",
    title: "Secondary School",
    org: "Army Public School No. 2, Roorkee",
    summary: "Completed Class 10th with 92.4%.",
    tags: ["92.4%"],
    color: "bg-orange",
  },
  {
    emoji: "🔬",
    period: "Class 12th",
    title: "Senior Secondary (PCM)",
    org: "Army Public School No. 2, Roorkee",
    summary: "Completed Class 12th in Physics, Chemistry and Mathematics with 84.4%.",
    tags: ["PCM", "84.4%"],
    color: "bg-purple",
  },
  {
    emoji: "🎓",
    period: "May 2022 — Jun 2026",
    title: "B.Tech, Computer Science (Hons.)",
    org: "Jaypee University of Information Technology, Solan",
    summary: "CGPA 8.19/10. Certifications: Mastering DSA, Data Analytics (Google), Software Engineer and Python Basics (HackerRank).",
    tags: ["DSA", "Data Analytics", "Python", "C++"],
    color: "bg-yellow",
  },
  {
    emoji: "🛠",
    period: "Jan 2026 — Jul 2026",
    title: "Software Intern",
    org: "Axeno Consulting",
    summary:
      "Built 20+ frontend components in AEM for automotive lead forms and internal tools, validated large CSV datasets on S3, and traced production issues through CloudWatch logs.",
    tags: ["AEM", "JavaScript", "SCSS", "AWS S3", "CloudWatch"],
    color: "bg-blue",
  },
  {
    emoji: "💼",
    period: "Jul 2026 — Present",
    title: "Software Engineer L1",
    org: "Axeno Consulting",
    summary:
      "Backend engineer across MG Motor, JSW Motors and Swiftex: APIs, lead flows, vendor integrations and a car launch, plus reporting. Mentor an intern on AWS serverless and middleware design.",
    tags: ["AWS Lambda", "Node.js", "MySQL", "React", "Netlify Functions"],
    color: "bg-pink",
  },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const road = root.current!.querySelector<HTMLElement>(".road")!;
      const svg = road.querySelector("svg")!;
      const paths = svg.querySelectorAll("path");
      const drawn = svg.querySelector<SVGPathElement>(".road-drawn")!;
      const rocket = road.querySelector<HTMLElement>(".rocket")!;
      const cards = gsap.utils.toArray<HTMLElement>(".milestone", road);
      const dots = gsap.utils.toArray<HTMLElement>(".stop", road);
      let progress = 0;

      // Route the road through a stop beside each card, measured from the real layout.
      // Plain DOM writes (not gsap.set) so a GSAP revert can never wipe the dot positions.
      const build = () => {
        const W = road.offsetWidth;
        const H = road.offsetHeight;
        const mobile = !window.matchMedia("(min-width: 768px)").matches; // same breakpoint as the md: classes
        const cx = mobile ? 20 : W / 2;
        const sway = mobile ? 0 : 60;
        const pts = [{ x: cx, y: 0 }];
        cards.forEach((c, i) => {
          const p = { x: cx + (i % 2 ? sway : -sway), y: c.offsetTop + 48 };
          pts.push(p);
          dots[i].style.left = `${p.x}px`;
          dots[i].style.top = `${p.y}px`;
        });
        pts.push({ x: cx, y: H });
        let d = `M${pts[0].x} 0`;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1];
          const b = pts[i];
          const my = (a.y + b.y) / 2;
          d += ` C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
        }
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        paths.forEach((p) => p.setAttribute("d", d));
      };

      // The drawn line and the rocket are both derived from the live path on every frame,
      // so they cannot drift apart (a cached motion path / dash length could).
      const render = () => {
        const len = drawn.getTotalLength();
        const l = len * progress;
        drawn.style.strokeDasharray = `${l} ${len}`;
        drawn.style.visibility = l > 0 ? "visible" : "hidden";
        const pt = drawn.getPointAtLength(l);
        const a = drawn.getPointAtLength(Math.max(0, l - 2));
        const b = drawn.getPointAtLength(Math.min(len, l + 2));
        const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 45; // the emoji points up-right
        rocket.style.transform = `translate(${pt.x - rocket.offsetWidth / 2}px, ${pt.y - rocket.offsetHeight / 2}px) rotate(${deg}deg)`;
      };

      build();
      render();
      ScrollTrigger.addEventListener("refreshInit", build);
      ScrollTrigger.create({
        trigger: road,
        start: "top 60%",
        end: "bottom 60%",
        onUpdate: (self) => {
          progress = self.progress;
          render();
        },
        onRefresh: (self) => {
          progress = self.progress;
          render();
        },
      });
      // Rebuild when fonts load or the section's height changes, not just on window resize
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(road);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      cards.forEach((card, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 62%", toggleActions: "play none none reverse" } })
          .to(dots[i], { scale: 1.4, backgroundColor: "#ff7a45", duration: 0.3, ease: "back.out(4)" })
          .from(card, { scale: 0.6, rotate: i % 2 ? 12 : -12, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 0);
      });

      return () => {
        ro.disconnect();
        ScrollTrigger.removeEventListener("refreshInit", build);
      };
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="relative overflow-hidden border-y-[3px] border-ink bg-mint px-4 py-32 md:px-10 md:py-40">
      <div className="mx-auto mb-24 max-w-6xl text-center">
        <p className="brut-sm mb-6 inline-block rounded-full bg-white px-4 py-1 font-display text-sm font-semibold">The road so far</p>
        <h2 className="font-display text-[clamp(2.25rem,11vw,3.75rem)] leading-[0.9] font-extrabold tracking-tight md:text-8xl">Education &amp; Experience</h2>
      </div>

      <div className="road relative mx-auto flex max-w-5xl flex-col gap-20 pb-24 pl-12 md:gap-28 md:pl-0">
        <svg preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path className="stroke-ink/25" fill="none" strokeWidth="6" strokeDasharray="14 14" strokeLinecap="round" />
          <path className="road-drawn stroke-ink" fill="none" strokeWidth="6" strokeLinecap="round" />
        </svg>

        {milestones.map((m, i) => (
          <article
            key={m.title}
            className={`milestone brut relative rounded-3xl bg-white p-6 md:w-[42%] md:p-8 ${i % 2 ? "md:self-end" : "md:self-start"}`}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className={`brut-sm flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${m.color}`}>{m.emoji}</span>
              <span className="font-display text-sm font-bold uppercase tracking-wide">{m.period}</span>
            </div>
            <h3 className="font-display text-2xl leading-tight font-extrabold md:text-3xl">{m.title}</h3>
            <p className="mt-1 font-semibold opacity-70">{m.org}</p>
            <p className="mt-4 leading-relaxed">{m.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {m.tags.map((t) => (
                <span key={t} className="rounded-full border-2 border-ink px-3 py-0.5 text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}

        {milestones.map((m) => (
          <span
            key={m.title}
            aria-hidden
            className="stop absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-white"
          />
        ))}

        <span aria-hidden className="rocket absolute top-0 left-0 z-10 text-5xl">
          🚀
        </span>
      </div>
    </section>
  );
}
