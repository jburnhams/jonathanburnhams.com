// The projects on /projects, typed. The words live in projects.json so the build script
// (scripts/race-pages.mjs, projectsPage) can put the same text in the page's static HTML.
import data from './projects.json';

export interface ProjectLink { label: string; href: string }
export interface Project {
  name: string;
  /** One sentence: what it does, for whom. */
  summary: string;
  /** The problem it solves and how, a paragraph each. */
  body: string[];
  built: string[];
  /** How it is tested and shipped: tests, CI, builds, docs, demos. */
  checked: string;
  /** The first is the source on GitHub. */
  links: ProjectLink[];
}
export interface ProjectCategory { id: string; title: string; intro: string; projects: Project[] }

export const GITHUB: string = data.github;
export const categories: ProjectCategory[] = data.categories;
