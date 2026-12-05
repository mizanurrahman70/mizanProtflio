import { HiCheck, HiOutlineDocumentText } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { spotlightHandlers } from "../components/spotlight";
import { highlights, kodezenProducts, principles, profile } from "../data/portfolio";

const About = () => (
  <section id="about" className="container-x section-pad">
    <SectionHeader
      index="01"
      eyebrow="About"
      title={
        <>
          Design to production, <span className="text-accent">owned end to end.</span>
        </>
      }
      intro="Live client platforms, Shopify stores, Gutenberg block plugins and automation tools: I've shipped all four to real users."
    />

    <div className="grid gap-5 lg:grid-cols-12">
      {/* Summary */}
      <Reveal {...spotlightHandlers} className="card spotlight flex flex-col p-7 sm:p-10 lg:col-span-7">
        <p className="font-display text-2xl font-medium leading-snug text-fg sm:text-[1.7rem]">
          {profile.summary}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-muted">{profile.summaryMore}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <a href={profile.resume} download="Md_Mizanur_Rahman_Resume.pdf" className="btn-primary">
            <HiOutlineDocumentText size={18} /> Download resume
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch <HiArrowUpRight />
          </a>
        </div>
      </Reveal>

      {/* How I work */}
      <Reveal delay={100} {...spotlightHandlers} className="card spotlight p-7 sm:p-10 lg:col-span-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">How I work</p>
        <ol className="mt-6 space-y-6">
          {principles.map((p, i) => (
            <li key={p.title} className="flex gap-5">
              <span className="font-display text-3xl font-bold leading-none text-accent/80">0{i + 1}</span>
              <div>
                <h3 className="font-display text-xl font-semibold text-fg">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Key achievements */}
      <Reveal delay={60} {...spotlightHandlers} className="card spotlight p-7 sm:p-10 lg:col-span-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Key achievements</p>
        <ul className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
          {highlights.map((h) => (
            <li key={h} className="flex gap-3.5">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <HiCheck size={14} />
              </span>
              <span className="leading-relaxed text-fg/85">{h}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Products */}
      <Reveal delay={140} {...spotlightHandlers} className="card spotlight flex flex-col p-7 sm:p-10 lg:col-span-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Kodezen product suite</p>
        <p className="mt-4 font-display text-6xl font-bold text-fg">
          {kodezenProducts.length}
          <span className="text-accent">+</span>
        </p>
        <p className="mt-1 text-muted">products I contributed frontend work to</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-8">
          {kodezenProducts.map((p) => (
            <li key={p} className="rounded-full border border-line/10 bg-ink/50 px-3.5 py-1.5 text-sm text-fg/90">
              {p}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default About;
