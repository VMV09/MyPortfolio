import { ResponsiveImage } from "./ResponsiveImage";

export const ResearchPortrait = () => (
  <figure aria-label="Vishruth M V, AI Systems Engineer" className="relative mx-auto w-full max-w-md aspect-3/4 overflow-hidden rounded-3xl shadow-sm md:max-w-[350px] lg:max-w-[380px]">
    <ResponsiveImage
      src="/Speaker.jpeg"
      alt="Vishruth M V speaking about intelligent computing and AI systems"
      className="h-full w-full object-cover"
      fetchPriority="high"
      sizes="(min-width: 1024px) 380px, (min-width: 768px) 350px, (min-width: 496px) 448px, calc(100vw - 48px)"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent px-6 pb-6 pt-16">
      <span className="mb-2 inline-block max-w-full rounded-full bg-google-blue/20 px-3 py-1 text-center text-xs font-semibold uppercase leading-snug tracking-widest text-blue-200">
        Intelligent Computing
      </span>
      <h3 className="text-xl font-bold text-white sm:text-2xl">AI Systems Engineer</h3>
      <p className="max-w-full text-pretty text-sm font-medium leading-snug text-white/75">From Theory to Intelligent Systems</p>
    </figcaption>
  </figure>
);
