import { GraduationCap, Globe, Lightbulb } from "lucide-react";
import { competencyGroups, profile, publications } from "../data/profile";

export const About = () => (
  <section className="section-container relative" aria-labelledby="about-title">
    <span className="text-sm font-bold uppercase tracking-widest text-google-blue">About</span>
    <h2 id="about-title" className="mt-4 text-4xl font-bold md:text-6xl">Academic foundations</h2>
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="premium-card p-8"><h3 className="text-2xl font-semibold">Computer science, from theory to systems</h3><p className="mt-5 leading-8 text-text-secondary">{profile.narrative}</p></div>
      <div className="premium-card p-8"><GraduationCap className="h-8 w-8 text-google-yellow" /><h3 className="mt-4 text-xl font-semibold">{profile.education}</h3><p className="mt-3 text-text-secondary">{profile.degree}</p><p className="mt-2 text-sm text-text-secondary">{profile.educationYears} · CGPA {profile.cgpa}</p></div>
      <div className="premium-card p-8"><Lightbulb className="h-7 w-7 text-google-blue" /><h3 className="mt-4 text-xl font-semibold">Research interests</h3><ul className="mt-4 flex flex-wrap gap-2">{profile.researchInterests.map((interest) => <li key={interest} className="rounded-md border border-hairline/10 px-3 py-2 text-sm text-text-secondary">{interest}</li>)}</ul></div>
      <div className="premium-card p-8"><Globe className="h-7 w-7 text-google-green" /><h3 className="mt-4 text-xl font-semibold">At a glance</h3><p className="mt-4 text-text-secondary">{publications.length} published research papers · Bengaluru, India</p></div>
    </div>
    <div className="mt-16"><h3 className="text-2xl font-semibold">Technical competencies</h3><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{Object.entries(competencyGroups).map(([group, items]) => <div key={group} className="rounded-xl border border-hairline/10 p-5 lg:last:col-start-2"><h4 className="font-semibold text-google-blue">{group}</h4><p className="mt-3 text-sm leading-6 text-text-secondary">{items.join(" · ")}</p></div>)}</div></div>
  </section>
);
