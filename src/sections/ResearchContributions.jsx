import { ExternalLink } from "lucide-react";
import { publications } from "../data/profile";

const presentations = [
  { title: "IITCEE 2025", detail: "Presented the student dropout mitigation research at the IEEE IITCEE conference, Bengaluru, January 2025.", status: "Conference presentation completed" },
  { title: "Review of Supply Chain Management Practices in Pharmacies and Small-Scale Clinics", detail: "Presented at the International Conference on Leveraging Artificial Intelligence for Multidisciplinary Innovation and Sustainability (ICAIMIS 2026) on 23 January 2026.", status: "Conference presentation completed; publication pending" },
];
const service = [
  { title: "Global Symposium on Emerging and Communication Technologies", role: "Reviewer", year: "2026" },
  { title: "11th International Conference on Research in Intelligent Computing in Engineering", role: "Reviewer", year: "2026" },
  { title: "Smart India Hackathon Internal Selection, B.N.M. Institute of Technology", role: "Hackathon Judge", year: "September 2026" },
  { title: "Entrepreneurship Development Cell", role: "Technical Mentor", year: "Eureka! 2025, IIT Bombay · Team secured first runner-up" },
];
const authorName = "Vishruth M. V.";

export default function ResearchContributions() {
  return (
    <section className="section-container relative" aria-labelledby="research-title">
      <div className="max-w-3xl"><span className="text-sm font-bold uppercase tracking-widest text-google-blue">Research</span><h2 id="research-title" className="mt-4 text-4xl font-bold md:text-6xl">Research & academic contributions</h2><p className="mt-5 leading-7 text-text-secondary">Published work, conference presentations, academic service and undergraduate research projects.</p></div>
      <div className="mt-14"><h3 className="text-2xl font-semibold">Publications</h3><div className="mt-6 grid gap-6 lg:grid-cols-2">{publications.map((paper) => <article key={paper.doi} className="premium-card flex h-full flex-col p-7"><p className="text-xs font-semibold uppercase tracking-wider text-google-blue">{paper.status} · {paper.year}</p><h4 className="mt-3 text-xl font-semibold leading-snug">{paper.title}</h4><p className="mt-4 text-sm leading-6 text-text-secondary">{paper.authors.map((author, index) => <span key={author}>{index > 0 ? ", " : ""}{author === authorName ? <strong className="text-text-primary">{author}</strong> : author}</span>)}</p><p className="mt-3 text-sm text-text-secondary">{paper.venue}</p><p className="mt-4 text-sm leading-6 text-text-secondary">{paper.summary}</p><a className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-google-blue" href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer">DOI: {paper.doi}<ExternalLink className="h-4 w-4" /></a></article>)}</div></div>
      <div className="mt-14"><h3 className="text-2xl font-semibold">Conference presentations</h3><div className="mt-6 grid gap-4 md:grid-cols-2">{presentations.map((item) => <article key={item.title} className="rounded-xl border border-hairline/10 p-6"><p className="text-xs uppercase tracking-wider text-google-blue">{item.status}</p><h4 className="mt-3 text-xl font-semibold">{item.title}</h4><p className="mt-3 text-sm leading-6 text-text-secondary">{item.detail}</p></article>)}</div></div>
      <div className="mt-14"><h3 className="text-2xl font-semibold">Academic service</h3><div className="mt-6 grid gap-4 md:grid-cols-2">{service.map((item) => <article key={item.title} className="rounded-xl border border-hairline/10 p-6"><p className="text-xs uppercase tracking-wider text-google-blue">{item.role} · {item.year}</p><h4 className="mt-3 text-lg font-semibold">{item.title}</h4></article>)}</div></div>
      <div className="mt-14"><h3 className="text-2xl font-semibold">Research projects & science communication</h3><p className="mt-3 text-text-secondary">Explore the pharmacy supply chain, student dropout mitigation and campus placement research projects below. I also presented surface tension concepts for Science in Action at the Jawaharlal Nehru Planetarium.</p><a href="/#projects" className="mt-4 inline-block text-google-blue">Explore projects →</a></div>
    </section>
  );
}
