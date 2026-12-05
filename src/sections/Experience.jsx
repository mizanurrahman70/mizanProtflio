import { useEffect, useRef } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { HiCheck } from "react-icons/hi";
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

        <ol className="space-y-6 lg:space-y-[14vh]">
          {experience.map((job, i) => (
            <li
              key={job.role + job.period}
              ref={(el) => (cardRefs.current[i] = el)}
              style={{ "--i": i }}
              className="stack-card origin-top will-change-transform"
            >
              <Reveal {...spotlightHandlers}>
                <article className="card spotlight grid overflow-hidden !bg-surface shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.6)] lg:min-h-[400px] lg:grid-cols-[1.1fr_1fr]">
                  {/* Left: who / where / when */}
                  <div className="flex flex-col p-7 sm:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <p className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
                        {job.period}
                        {job.current && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 font-sans text-xs font-medium text-accent">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
                            Now
                          </span>
                        )}
                      </p>
                      <span className="shrink-0 whitespace-nowrap font-mono text-sm text-muted">
                        {String(i + 1).padStart(2, "0")}
                        <span className="text-muted/50"> / {String(experience.length).padStart(2, "0")}</span>
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
                      {job.role}
                    </h3>
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-2 inline-flex w-fit items-center gap-1.5 text-lg font-medium text-accent"
                    >
                      {job.company}
                      <HiArrowUpRight className="text-base transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>

                    {job.project && (
                      <p className="mt-5 w-fit rounded-full border border-line/10 px-3 py-1 text-sm text-fg/90">
                        {job.project}
                      </p>
                    )}
                    <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{job.summary}</p>

                    {job.tech.length > 0 && (
                      <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                        {job.tech.map((t) => (
                          <li key={t} className="chip">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Right: key impact */}
                  <div className="flex flex-col justify-center gap-3 border-t border-line/[0.06] bg-ink/40 p-7 sm:p-10 lg:border-l lg:border-t-0">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Key impact</p>
                    <ul className="space-y-3">
                      {job.impact.map((item) => (
                        <li
                          key={item.title}
                          className="flex gap-4 rounded-2xl border border-line/[0.06] bg-surface/80 p-4 transition-colors hover:border-accent/30 sm:p-5"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                            <HiCheck size={16} />
                          </span>
                          <div>
                            <h4 className="font-display text-lg font-semibold text-fg">{item.title}</h4>
                            <p className="mt-0.5 leading-relaxed text-muted">{item.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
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
