// Code. One question: "What does he build, and is it any good?" Finding: the agent work first
// (what he wants to be known for), then a few things he has written and published, each with the problem it solves, what it is made of and how it is kept
// working; everything else is one link away on GitHub. Read mode (DESIGN.md): a list to read down,
// not a grid of cards. Each project is a row: its name, one sentence and its links on the start
// side, the longer account on the end side. Words live in src/data/projects.json, shared with the
// static HTML the build writes for /code/ (scripts/race-pages.mjs).
import { useState, type ReactNode } from 'react';
import { Button } from 'strata-react';
import { sessionPhoto, usePhotoPalette } from '../backgrounds';
import { PlainBand } from '../components/PhotoBand';
import { GITHUB, categories, type Project, type ProjectImage, type ProjectPlay } from '../data/projects';

// A link to another site, drawn as strata's TextLink. Not TextLink itself: in strata-react 1.3.x
// TextLink runs an `href` through React Router's useHref, which turns https://github.com/x into
// /https:/github.com/x. Fixed in strata-react 2 (its commit 729fe38); swap back when the site moves.
function OutLink({ href, label, children }: { href: string; label?: string; children: ReactNode }) {
  return (
    <a href={href} aria-label={label} className="rounded-control text-primary-11 underline underline-offset-4 transition-state hover:text-primary-12">
      {children}
    </a>
  );
}

const pictureClass = 'h-auto w-full rounded-surface border border-border bg-muted';

function Img({ image }: { image: ProjectImage }) {
  return (
    <img
      src={`${image.src}-1600.webp`}
      srcSet={`${image.src}-800.webp 800w, ${image.src}-1600.webp 1600w`}
      sizes="(min-width: 72rem) 44rem, (min-width: 48rem) 66vw, 100vw"
      width={1600}
      height={1000}
      loading="lazy"
      decoding="async"
      alt={image.alt}
      className={pictureClass}
    />
  );
}

function Picture({ image }: { image: ProjectImage }) {
  return (
    <figure className="grid gap-2">
      <Img image={image} />
      <figcaption className="type-caption text-muted-foreground">{image.caption}</figcaption>
    </figure>
  );
}

// A project that runs here: its picture with one button, and the project's own page in an iframe
// once pressed. Not before: quake2ts downloads id's 39 MB demo, which a visitor reading the page
// has not asked for. The frame takes the picture's place at the same size, so nothing below moves.
function PlayHere({ play, image }: { play: ProjectPlay; image: ProjectImage }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="grid gap-2">
      {playing ? (
        <iframe src={play.src} title={play.title} allow="fullscreen" className={pictureClass} style={{ aspectRatio: '16 / 10' }} />
      ) : (
        <div className="relative">
          <Img image={image} />
          <div className="absolute inset-0 grid place-items-center">
            <Button variant="default" onPress={() => setPlaying(true)}>Play it here</Button>
          </div>
        </div>
      )}
      <figcaption className="type-caption text-muted-foreground">{playing ? play.note : `${image.caption} ${play.note}`}</figcaption>
    </figure>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const id = `project-${project.name}`;
  return (
    <article aria-labelledby={id} className="grid gap-4 py-8 md:grid-cols-3 md:gap-10">
      <div className="grid content-start gap-3">
        <h3 id={id} className="type-heading">{project.name}</h3>
        <p className="type-body">{project.summary}</p>
        <ul aria-label={`${project.name} links`} className="flex flex-wrap gap-x-4 gap-y-1">
          {project.links.map(l => (
            <li key={l.href}>
              <OutLink href={l.href} label={`${project.name}: ${l.label}`}>{l.label}</OutLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid content-start gap-4 md:col-span-2">
        {project.play ? <PlayHere play={project.play} image={project.image} /> : <Picture image={project.image} />}
        {project.body.map(p => <p key={p.slice(0, 32)} className="type-body max-w-prose text-muted-foreground">{p}</p>)}
        <dl className="grid max-w-prose gap-x-4 gap-y-2 type-body-sm sm:grid-cols-4">
          <dt className="type-label">Built with</dt>
          <dd className="text-muted-foreground sm:col-span-3">{project.built.join(', ')}</dd>
          <dt className="type-label">Tested and shipped</dt>
          <dd className="text-muted-foreground sm:col-span-3">{project.checked}</dd>
        </dl>
      </div>
    </article>
  );
}

export default function Code() {
  usePhotoPalette(sessionPhoto());
  return (
    <>
      <PlainBand title="Code">
        <p>
          Software I've built and maintain, all of it written with AI coding agents (agentic
          coding). The agent work comes first, then the libraries, and everything else is on{' '}
          <OutLink href={GITHUB}>GitHub</OutLink>.
        </p>
        <nav aria-label="Sections" className="mt-2">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {categories.map(c => (
              <li key={c.id}><OutLink href={`#${c.id}`}>{c.title}</OutLink></li>
            ))}
          </ul>
        </nav>
      </PlainBand>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 md:px-8">
        {categories.map(c => (
          <section key={c.id} aria-labelledby={c.id} className="grid gap-2">
            <h2 id={c.id} className="type-title scroll-mt-6">{c.title}</h2>
            <p className="type-body text-muted-foreground">{c.intro}</p>
            <div className="divide-y divide-border border-t border-border">
              {c.projects.map(p => <ProjectRow key={p.name} project={p} />)}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
