import { existsSync } from 'node:fs'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithStrata } from 'strata-react/testing'
import Code from '../pages/Code'
import { categories } from '../data/projects'

describe('Code page', () => {
  it('lists each project under its category, with what it solves and how it is built and checked', () => {
    renderWithStrata(<Code />)
    expect(screen.getByRole('heading', { level: 1, name: 'Code' })).toBeInTheDocument()
    const oss = screen.getByRole('region', { name: 'Open source' })
    const names = within(oss).getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    expect(names).toEqual(['strata-react', 'strata-python', 'image-stitch', 'leaflet-node', 'rom-scout'])
    const strata = screen.getByRole('article', { name: 'strata-react' })
    expect(within(strata).getByText('Built with')).toBeInTheDocument()
    expect(within(strata).getByText(/React Aria/, { selector: 'dd' })).toBeInTheDocument()
    const picture = within(strata).getByRole('img', { name: /kiln room/ })
    expect(picture).toHaveAttribute('srcset', '/code/strata-react-800.webp 800w, /code/strata-react-1600.webp 1600w')
  })

  it('links each project to its source, named by project, and the page to the GitHub profile', () => {
    renderWithStrata(<Code />)
    expect(screen.getByRole('link', { name: 'strata-react: Source' })).toHaveAttribute('href', 'https://github.com/jburnhams/strata-react')
    expect(screen.getByRole('link', { name: 'image-stitch: npm' })).toHaveAttribute('href', 'https://www.npmjs.com/package/image-stitch')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/jburnhams')
  })

  it('gives every project a source link first and at least one paragraph', () => {
    for (const p of categories.flatMap(c => c.projects)) {
      expect(p.links[0]).toEqual({ label: 'Source', href: `https://github.com/jburnhams/${p.name}` })
      expect(p.body.length).toBeGreaterThan(0)
      expect(existsSync(`public${p.image.src}-800.webp`) && existsSync(`public${p.image.src}-1600.webp`)).toBe(true)
    }
  })
})
