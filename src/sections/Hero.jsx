import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { HiArrowDown, HiArrowRight, HiOutlineDocumentText, HiOutlineLocationMarker } from "react-icons/hi";
import { profile } from "../data/portfolio";
import { socialLinks } from "../components/socialLinks";
import portrait from "../assets/mizan-hero.jpg";

const roles = ["Software Developer", "Frontend Developer", "React Engineer", "Shopify Developer"];

const longestRole = roles.reduce((a, b) => (b.length > a.length ? b : a));

const gridStyle = {
  backgroundImage:
    "linear-gradient(rgb(var(--line)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
};

const useRotatingRole = (interval = 2600) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    return () => clearInterval(id);
  }, [interval]);
  return roles[index];
};

/* Spiral-bound notebook card holding the rotating role */
const NotebookCard = ({ role }) => (
  <div className="relative mt-5 inline-block -rotate-2 sm:mt-6">
    {/* binder rings */}
    <div aria-hidden className="absolute -top-3 left-5 right-5 flex justify-between sm:-top-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="h-6 w-2 rounded-full border-2 border-muted/70 bg-ink sm:h-8 sm:w-2.5"
        />
      ))}
    </div>
    <div className="rounded-2xl bg-fg px-6 pb-4 pt-6 shadow-[0_20px_60px_-15px_rgb(0_0_0/0.5)] sm:px-9 sm:pb-5 sm:pt-8">
      <p className="sr-only">{roles.join(", ")}</p>
      <span aria-hidden className="grid whitespace-nowrap font-display text-[1.75rem] min-[400px]:text-[2rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
        {/* longest role reserves the width so the card doesn't jump */}
        <span className="invisible col-start-1 row-start-1">{longestRole}</span>
        <span key={role} className="role-in col-start-1 row-start-1">
          {role}
        </span>
      </span>
    </div>
  </div>
);

NotebookCard.propTypes = { role: PropTypes.string.isRequired };

const Hero = () => {
  const role = useRotatingRole();

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.035]" style={gridStyle} />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        {/* Left: headline */}
        <div className="order-2 lg:order-1">
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.role} · {profile.focus}
          </p>

          <h1 className="mt-5 font-display font-bold leading-[1.02] tracking-tight">
            <span className="block text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Hi, I&apos;m {profile.shortName}
            </span>
            <span className="block text-[2.75rem] text-muted sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              I am a
            </span>
          </h1>

          <NotebookCard role={role} />

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            I take web products from design to production with{" "}
            <span className="text-fg">React, Next.js, TypeScript and Shopify</span>: live client
            platforms, e-commerce stores, Gutenberg block plugins and automation tools. Give me a product
            and I&apos;ll own it end to end.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary group !py-[7px] !pl-[7px]">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-accent transition-transform group-hover:translate-x-0.5">
                <HiArrowRight />
              </span>
              Hire me
            </a>
            <a href="#work" className="btn-ghost">
              See my work <HiArrowDown />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              <HiOutlineDocumentText size={18} /> Resume
            </a>
          </div>
        </div>

        {/* Right: frameless portrait that fades into the page */}
        <div className="order-1 mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:order-2 lg:mr-0 lg:max-w-[560px]">
          <div className="relative">
            {/* soft accent glow behind the figure */}
            <div aria-hidden className="absolute inset-x-[12%] bottom-[8%] top-[18%] rounded-full bg-accent/20 blur-[90px]" />

            <img
              src={portrait}
              alt="Portrait of Md Mizanur Rahman"
              className="hero-portrait relative aspect-square w-full object-cover object-top"
            />

            {/* small pointer tag on the figure, like the reference */}
            <span className="absolute -left-[4%] top-[34%] hidden items-center gap-2 sm:inline-flex lg:-left-[16%]">
              <span className="rounded-lg border border-line/10 bg-ink/70 px-3 py-1.5 font-display text-sm font-medium text-fg shadow-lg backdrop-blur-md">
                Hey, that&apos;s me!
              </span>
              <span aria-hidden className="h-px w-6 bg-fg/40 sm:w-10" />
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.2)]" />
            </span>

            {/* current role chip */}
            <a
              href={profile.companyLink}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-[6%] right-0 rounded-2xl border border-line/10 bg-ink/70 px-4 py-3 shadow-xl backdrop-blur-md transition-colors hover:border-accent/50 sm:right-[2%]"
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Currently</span>
              <span className="mt-0.5 block text-sm font-medium text-fg">
                {profile.role} @ <span className="text-accent">{profile.company}</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="container-x relative mt-14 sm:mt-16">
        <div className="flex flex-col items-start gap-4 border-t border-line/[0.08] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-fg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for work
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <HiOutlineLocationMarker className="text-accent" /> Remote-first · Based in Bangladesh
          </span>
          <div className="flex items-center gap-1">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-full p-2.5 text-muted transition-colors hover:text-accent"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
