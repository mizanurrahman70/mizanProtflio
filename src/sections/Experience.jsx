import { useEffect, useRef } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { spotlightHandlers } from "../components/spotlight";
import { experience } from "../data/portfolio";

const Experience = () => {
  const cardRefs = useRef([]);

  /* As the next card slides over a stuck card, shrink and dim the one underneath. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      cardRefs.current.forEach((el, i) => {
        const next = cardRefs.current[i + 1];
        if (!el || !next) return;
        const stuck = getComputedStyle(el).position === "sticky";
        if (!stuck) {
          el.style.transform = "";
          el.style.filter = "";
          return;
        }
        const top = el.getBoundingClientRect().top;
        const nextTop = next.getBoundingClientRect().top;
        // how far the next card has travelled toward covering this one (0 → 1)
        const progress = Math.min(1, Math.max(0, 1 - (nextTop - top) / el.offsetHeight));
        el.style.transform = `scale(${1 - progress * 0.06})`;
        el.style.filter = `brightness(${1 - progress * 0.14})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="experience" className="section-pad border-y border-line/[0.06] bg-surface/30">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve been <span className="text-accent">shipping.</span>
            </>
          }
          intro="Two-plus years across four roles, building live products that real people and businesses use every day."
        />

        <ol className="space-y-6 lg:space-y-[18vh]">
          {experience.map((job, i) => (
            <li
              key={job.role + job.period}
              ref={(el) => (cardRefs.current[i] = el)}
              style={{ "--i": i }}
              className="stack-card origin-top will-change-transform"
            >
              <Reveal {...spotlightHandlers}>
                <article className="card spotlight overflow-hidden bg-surface p-7 shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.6)] sm:p-10">
                  <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <p className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
                        {job.period}
                        {job.current && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 font-sans text-xs font-medium text-accent">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
                            Current role
                          </span>
                        )}
                      </p>
                      <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                        {job.role}
                      </h3>
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noreferrer"
                        className="group mt-1.5 inline-flex items-center gap-1.5 text-lg font-medium text-accent"
                      >
                        {job.company}
                        <HiArrowUpRight className="text-base transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                    <span className="font-display text-5xl font-bold leading-none text-line/[0.12] sm:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </header>

                  {job.project && <p className="mt-6 font-medium text-fg">{job.project}</p>}
                  <p className={`${job.project ? "mt-1.5" : "mt-6"} max-w-[68ch] text-lg leading-relaxed text-fg/80`}>
                    {job.summary}
                  </p>

                  <ul className="mt-6 max-w-[75ch] space-y-3.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3.5 leading-relaxed text-muted">
                        <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {job.tech.length > 0 && (
                    <ul className="mt-7 flex flex-wrap gap-2 border-t border-line/[0.06] pt-6">
                      {job.tech.map((t) => (
                        <li key={t} className="chip">{t}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
