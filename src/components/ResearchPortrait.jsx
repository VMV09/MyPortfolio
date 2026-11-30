import { ResponsiveImage } from "./ResponsiveImage";

export const ResearchPortrait = () => (
  <figure className="relative mx-auto w-full max-w-md aspect-3/4 overflow-hidden rounded-3xl shadow-sm md:max-w-[350px] lg:max-w-[380px]">
    <ResponsiveImage
      src="/Speaker.jpeg"
      alt="Vishruth M V speaking about AI research"
      className="h-full w-full object-cover"
      fetchPriority="high"
      sizes="(min-width: 1024px) 380px, (min-width: 768px) 350px, (min-width: 496px) 448px, calc(100vw - 48px)"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent px-6 pb-6 pt-16">
      <span className="mb-2 inline-block rounded-full bg-google-blue/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-200">
        Research
      </span>
      <h3 className="text-2xl font-bold text-white">AI Researcher</h3>
      <p className="text-sm font-medium text-white/75">ML &amp; Data Science</p>
    </figcaption>
  </figure>
);
