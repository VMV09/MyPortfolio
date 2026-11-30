import { ResponsiveImage } from "../components/ResponsiveImage";
import { experiences } from "../data/profile";

export const Experience = () => (
  <section id="experience" className="section-container relative" aria-labelledby="experience-title">
    <div className="mb-14 max-w-3xl">
      <span className="text-sm font-medium uppercase tracking-widest text-google-blue">Professional experience</span>
      <h2 id="experience-title" className="mt-4 text-4xl font-bold md:text-6xl">Engineering in practice</h2>
      <p className="mt-5 leading-7 text-text-secondary">A journey through software engineering, intelligent systems development and applied research across industrial, enterprise and public-sector environments.</p>
    </div>
    <div className="grid gap-6 md:grid-cols-2">
      {experiences.map((experience) => (
        <article key={experience.company} className="premium-card h-full p-7">
          <div className="flex items-start gap-4">
            <ResponsiveImage src={experience.logo} alt={`${experience.company} logo`} className="h-14 w-20 shrink-0 object-contain" loading="lazy" sizes="80px" />
            <div><p className="text-xs font-semibold uppercase tracking-wider text-google-blue">{experience.period}</p><h3 className="mt-1 text-xl font-semibold">{experience.role}</h3><p className="text-sm text-text-secondary">{experience.company}</p></div>
          </div>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-text-secondary">{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
);
