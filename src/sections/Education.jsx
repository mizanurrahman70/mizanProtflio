import { HiOutlineAcademicCap } from "react-icons/hi";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { spotlightHandlers } from "../components/spotlight";
import { education } from "../data/portfolio";

const Education = () => (
  <section id="education" className="container-x section-pad">
    <SectionHeader
      index="05"
      eyebrow="Education"
      title={
        <>
          Learning, formally <span className="text-accent">and on the job.</span>
        </>
      }
    />

    <div className="grid gap-5 md:grid-cols-2">
      {education.map((e, i) => {
        const ongoing = /current/i.test(e.period);
        return (
          <Reveal key={e.degree} delay={i * 100} {...spotlightHandlers} className="card spotlight card-hover flex flex-col p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <HiOutlineAcademicCap size={24} />
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  ongoing ? "bg-accent/10 text-accent" : "border border-line/10 text-muted"
                }`}
              >
                {e.period}
              </span>
            </div>
            <h3 className="mt-8 font-display text-2xl font-semibold leading-snug text-fg">{e.degree}</h3>
            <p className="mt-2 text-lg text-muted">{e.school}</p>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Education;
