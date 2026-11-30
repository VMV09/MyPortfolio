import { ResearchPortrait } from "../components/ResearchPortrait";
import { TextType } from "../components/TextType";
import { profile } from "../data/profile";

export const Hero = () => (
  <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
    <div className="section-container relative z-10 w-full">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="min-w-0 space-y-9">
          <h1 className="hero-title"><span className="hero-greeting">Hey, I'm {profile.name}</span><br /><TextType text={[profile.title, "AI Systems Developer", "Computer Science Researcher", "Technical Presenter"]} typingSpeed={100} deletingSpeed={50} pauseDuration={1500} /></h1>
          <p className="max-w-xl text-lg leading-8 text-text-secondary">{profile.introduction}</p>
          <div className="flex flex-wrap gap-3">
            <a href={profile.cvUrl} download="Vishruth_M_V_CV.pdf" className="rounded-xl bg-cta px-6 py-3 font-semibold text-cta-foreground transition-smooth hover:opacity-90">Download CV</a>
            <a href="/#research-academic-contributions" className="rounded-xl border border-hairline/20 px-6 py-3 font-semibold transition-smooth hover:border-google-blue">Explore Research</a>
            <a href="/#projects" className="rounded-xl border border-hairline/20 px-6 py-3 font-semibold transition-smooth hover:border-google-blue">Explore Projects</a>
          </div>
        </div>
        <ResearchPortrait />
      </div>
    </div>
  </section>
);
