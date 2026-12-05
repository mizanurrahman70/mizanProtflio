import { HiArrowUpRight } from "react-icons/hi2";
import PropTypes from "prop-types";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { spotlightHandlers } from "../components/spotlight";
import { featured } from "../data/portfolio";

/* bento spans on large screens: one hero card, then a row of smaller ones */
const spans = ["md:col-span-2 lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

const FeaturedCard = ({ item, index }) => {
  const Wrapper = item.link ? "a" : "div";
  const linkProps = item.link ? { href: item.link, target: "_blank", rel: "noreferrer" } : {};

  return (
    <Reveal delay={(index % 3) * 90} className={`h-full ${spans[index] ?? "lg:col-span-2"}`}>
      <Wrapper
        {...linkProps}
        {...spotlightHandlers}
        className={`card spotlight card-hover group relative flex h-full flex-col overflow-hidden p-7 sm:p-9 ${
          index === 0 ? "min-h-[340px] bg-gradient-to-br from-accent/[0.08] via-surface/60 to-surface/60" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
          <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
            {item.ownership}
          </span>
        </div>

        <h3
          className={`mt-auto flex items-center gap-2 pt-12 font-display font-bold tracking-tight ${
            index === 0 ? "text-4xl sm:text-5xl" : "text-3xl"
          }`}
        >
          {item.name}
          {item.link && (
            <HiArrowUpRight className="text-xl text-muted transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
          )}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-accent">{item.kind}</p>
        <p className={`mt-4 leading-relaxed text-muted ${index === 0 ? "max-w-2xl text-lg" : ""}`}>{item.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
      </Wrapper>
    </Reveal>
  );
};


FeaturedCard.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    kind: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    link: PropTypes.string,
    ownership: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};


const Work = () => (
  <section id="work" className="container-x section-pad">
    <SectionHeader
      index="03"
      eyebrow="Selected work"
      title={
        <>
          Products I&apos;ve owned <span className="text-accent">and shipped.</span>
        </>
      }
      intro="Professional work first: live platforms and plugins with real users."
    />

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {featured.map((item, i) => (
        <FeaturedCard key={item.name} item={item} index={i} />
      ))}
    </div>

  </section>
);

export default Work;
