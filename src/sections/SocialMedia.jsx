import { Github, Linkedin } from "lucide-react";
import { profile } from "../data/profile";

export const SocialMedia = () => <section className="section-container"><h2 className="text-3xl font-semibold">Professional profiles</h2><div className="mt-6 flex flex-wrap gap-4"><a className="inline-flex items-center gap-2 text-google-blue" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" />LinkedIn</a><a className="inline-flex items-center gap-2 text-google-blue" href={profile.github} target="_blank" rel="noopener noreferrer"><Github className="h-5 w-5" />GitHub</a></div></section>;
