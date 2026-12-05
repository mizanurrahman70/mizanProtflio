import PropTypes from "prop-types";
import Reveal from "./Reveal";

const SectionHeader = ({ index, eyebrow, title, intro }) => (
  <Reveal className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
    <div>
      <p className="eyebrow flex items-center gap-3">
        <span className="font-mono text-muted">{index}</span>
        <span aria-hidden className="h-px w-8 bg-accent/60" />
        {eyebrow}
      </p>
      <h2 className="section-title mt-4 text-balance">{title}</h2>
    </div>
    {intro && <p className="max-w-xl text-lg leading-relaxed text-muted lg:justify-self-end">{intro}</p>}
  </Reveal>
);

SectionHeader.propTypes = {
  index: PropTypes.string.isRequired,
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  intro: PropTypes.node,
};

export default SectionHeader;
