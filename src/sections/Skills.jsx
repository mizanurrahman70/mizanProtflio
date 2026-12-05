import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiShopify,
  SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiPrisma, SiPostgresql, SiStrapi,
  SiFigma, SiVercel, SiNetlify, SiCanva, SiGooglegemini, SiClaude, SiOpenai, SiGit, SiGithub, SiGooglechrome,
} from "react-icons/si";
import PropTypes from "prop-types";
import { VscVscode } from "react-icons/vsc";
import { HiCheck } from "react-icons/hi";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { spotlightHandlers } from "../components/spotlight";
import { skills } from "../data/portfolio";

/* Cursor isn't in react-icons yet: its cube mark, drawn inline */
const CursorIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" aria-hidden {...props}>
    <path d="M11.5 1.3 2.6 6.4a1 1 0 0 0-.5.9v9.4c0 .4.2.7.5.9l8.9 5.1c.3.2.7.2 1 0l8.9-5.1c.3-.2.5-.5.5-.9V7.3a1 1 0 0 0-.5-.9l-8.9-5.1a1 1 0 0 0-1 0ZM4.4 7.6h15.1L12 20.7V12L4.4 7.6Z" />
  </svg>
);

/* real brand logos in their brand colours; null = monochrome brand, follows the theme text colour */
const icons = {
  HTML5: [SiHtml5, "#E34F26"],
  CSS3: [SiCss3, "#1572B6"],
  JavaScript: [SiJavascript, "#F7DF1E"],
  TypeScript: [SiTypescript, "#3178C6"],
  "React.js": [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, null],
  Redux: [SiRedux, "#764ABC"],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  Shopify: [SiShopify, "#7AB55C"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  "Express.js": [SiExpress, null],
  MongoDB: [SiMongodb, "#47A248"],
  Mongoose: [SiMongoose, "#B83A3A"],
  Prisma: [SiPrisma, null],
  PostgreSQL: [SiPostgresql, "#4169E1"],
  Strapi: [SiStrapi, "#4945FF"],
  "VS Code": [VscVscode, "#007ACC"],
  "Chrome DevTools": [SiGooglechrome, "#4285F4"],
  Figma: [SiFigma, "#F24E1E"],
  Git: [SiGit, "#F05032"],
  GitHub: [SiGithub, null],
  Vercel: [SiVercel, null],
  Netlify: [SiNetlify, "#00C7B7"],
  Canva: [SiCanva, "#00C4CC"],
  Cursor: [CursorIcon, null],
  Gemini: [SiGooglegemini, "#8E75B2"],
  Claude: [SiClaude, "#D97757"],
  ChatGPT: [SiOpenai, null],
};

const BrandIcon = ({ name, className = "" }) => {
  const entry = icons[name];
  if (!entry) return <HiCheck className={`text-accent ${className}`} />;
  const [Icon, color] = entry;
  return <Icon className={`${color ? "" : "text-fg"} ${className}`} style={color ? { color } : undefined} />;
};

/* bento layout on large screens, keyed by group name */
const layout = {
  Frontend: "lg:col-span-7",
  Backend: "lg:col-span-5",
  "E-commerce": "lg:col-span-4",
  "Design & Tools": "lg:col-span-8",
  "Soft skills": "lg:col-span-12",
};

const marqueeItems = ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Shopify", "Node.js", "MongoDB", "PostgreSQL", "Prisma", "Redux", "Figma", "Strapi"];

const Pill = ({ name }) => {
  return (
    <li className="inline-flex items-center gap-2 rounded-xl border border-line/[0.08] bg-ink/60 px-3.5 py-2 text-[15px] text-fg/90 transition-colors hover:border-accent/40 hover:text-fg">
      <BrandIcon name={name} />
      {name}
    </li>
  );
};

const Skills = () => (
  <section id="skills" className="section-pad border-y border-line/[0.06] bg-surface/30">
    <div className="container-x">
      <SectionHeader
        index="04"
        eyebrow="Skills"
        title={
          <>
            The <span className="text-accent">toolkit.</span>
          </>
        }
        intro="A modern JavaScript stack end to end, plus Shopify for e-commerce and the design and AI tools I use every day."
      />
    </div>

    {/* Scrolling tech strip */}
    <div className="marquee mb-14 overflow-hidden" aria-hidden>
      <ul className="marquee-track flex w-max gap-4">
        {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <li
              key={name + i}
              className="flex items-center gap-3 rounded-2xl border border-line/[0.08] bg-surface/70 px-6 py-4 font-display text-xl font-semibold text-fg/90"
            >
              <BrandIcon name={name} className="text-2xl" />
              {name}
            </li>
        ))}
      </ul>
    </div>

    <div className="container-x">
      <div className="grid gap-5 lg:grid-cols-12">
        {skills.map((group, i) => (
          <Reveal
            key={group.group}
            delay={(i % 2) * 100}
            {...spotlightHandlers}
            className={`card spotlight p-7 sm:p-9 ${layout[group.group] ?? "lg:col-span-6"}`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold text-fg">{group.group}</h3>
              <span className="font-mono text-xs text-muted">{group.items.length} {group.items.length === 1 ? "platform" : "skills"}</span>
            </div>
            {group.note && <p className="mt-2 leading-relaxed text-muted">{group.note}</p>}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <Pill key={item} name={item} />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

Pill.propTypes = { name: PropTypes.string.isRequired };
BrandIcon.propTypes = { name: PropTypes.string.isRequired, className: PropTypes.string };

export default Skills;
