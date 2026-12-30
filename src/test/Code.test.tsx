import { existsSync } from 'node:fs'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStrata } from 'strata-react/testing'
import Code from '../pages/Code'
import { categories } from '../data/projects'

describe('Code page', () => {
  it('lists each project under its category, with what it solves and how it is built and checked', () => {
    renderWithStrata(<Code />)
    expect(screen.getByRole('heading', { level: 1, name: 'Code' })).toBeInTheDocument()
    const oss = screen.getByRole('region', { name: 'Open source libraries' })
    const names = within(oss).getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(names).toEqual(['strata-react', 'strata-python', 'image-stitch', 'leaflet-node', 'rom-scout'])
    const strata = screen.getByRole('article', { name: 'strata-react' })
    expect(within(strata).getByText('Built with')).toBeInTheDocument()
    expect(within(strata).getByText(/React Aria/, { selector: 'dd' })).toBeInTheDocument()
    const picture = within(strata).getByRole('img', { name: /kiln room/ })
    expect(picture).toHaveAttribute('srcset', '/code/strata-react-800.webp 800w, /code/strata-react-1600.webp 1600w')
  })

  it('puts the agent work first, with its design, the harness and the model service', () => {
    renderWithStrata(<Code />)
    expect(categories[0].id).toBe('agents')
    const agents = screen.getByRole('region', { name: 'Agents and evals' })
    const names = within(agents).getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(names).toEqual(['agent-design', 'strata-agent', 'strata-models'])
    expect(screen.getByRole('link', { name: 'strata-agent: Site and evals' })).toHaveAttribute('href', 'https://jburnhams.github.io/strata-agent/')
    const projects = screen.getByRole('region', { name: 'Projects' })
    expect(within(projects).getByRole('article', { name: 'taxonomies' })).toBeInTheDocument()
  })

  it('links each project to its source, named by project, and the page to the GitHub profile', () => {
    renderWithStrata(<Code />)
    expect(screen.getByRole('link', { name: 'strata-react: Source' })).toHaveAttribute('href', 'https://github.com/jburnhams/strata-react')
    expect(screen.getByRole('link', { name: 'image-stitch: npm' })).toHaveAttribute('href', 'https://www.npmjs.com/package/image-stitch')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/jburnhams')
  })

  it('links to each section from the top of the page', () => {
    renderWithStrata(<Code />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    const links = within(nav).getAllByRole('link')
    expect(links.map(l => l.textContent)).toEqual(['Agents and evals', 'Open source libraries', 'Projects', 'Fun'])
    for (const l of links) {
      const target = document.getElementById(l.getAttribute('href')!.slice(1))
      expect(target).toHaveTextContent(l.textContent!)
    }
  })

  it('gives every project a source link first and at least one paragraph', () => {
    for (const p of categories.flatMap(c => c.projects)) {
      expect(p.links[0].label).toBe('Source')
      expect(p.links[0].href).toMatch(/^https:\/\/github\.com\/jburnhams\//)
      expect(p.body.length).toBeGreaterThan(0)
      expect(existsSync(`public${p.image.src}-800.webp`) && existsSync(`public${p.image.src}-1600.webp`)).toBe(true)
    }
  })
  it('loads Quake 2 in the Fun section only when asked, in a frame that may go full screen', async () => {
    const user = userEvent.setup()
    renderWithStrata(<Code />)
    const fun = screen.getByRole('region', { name: 'Fun' })
    const quake = within(fun).getByRole('article', { name: 'quake2ts' })
    expect(within(quake).getByText(/ported to TypeScript, built using AI coding agents/)).toBeInTheDocument()
    expect(within(quake).getByRole('link', { name: 'quake2ts: Site and labs' })).toHaveAttribute('href', 'https://quake2.jonathanburnhams.com/')
    expect(document.querySelector('iframe')).toBeNull()
    await user.click(within(quake).getByRole('button', { name: 'Play it here' }))
    const frame = within(quake).getByTitle(/demo1, running on quake2ts/)
    expect(frame).toHaveAttribute('src', 'https://quake2.jonathanburnhams.com/embed/play')
    expect(frame).toHaveAttribute('allow', 'fullscreen')
  })
})
