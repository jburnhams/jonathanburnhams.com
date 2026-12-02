// The projects on /code, typed. The words live in projects.json so the build script
// (scripts/race-pages.mjs, codePage) can put the same text in the page's static HTML.
import data from './projects.json';

export interface ProjectLink { label: string; href: string }
/** `src` is /code/<name> without its width: the page serves -800.webp and -1600.webp (16:10, made once by hand). */
export interface ProjectImage { src: string; alt: string; caption: string }
/** A page of the project that runs in an iframe here, loaded only when asked (it may download a lot). */
export interface ProjectPlay { src: string; title: string; note: string }
export interface Project {
  name: string;
  /** One sentence: what it does, for whom. */
  summary: string;
  /** The problem it solves and how, a paragraph each. */
  body: string[];
  built: string[];
  /** How it is tested and shipped: tests, CI, builds, docs, demos. */
  checked: string;
  image: ProjectImage;
  play?: ProjectPlay;
  /** The first is the source on GitHub. */
  links: ProjectLink[];
}
export interface ProjectCategory { id: string; title: string; intro: string; projects: Project[] }

export const GITHUB: string = data.github;
export const categories: ProjectCategory[] = data.categories;
