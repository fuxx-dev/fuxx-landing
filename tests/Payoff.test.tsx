import { render, screen } from '@testing-library/react'
import { setMatchMedia } from './setup'
import { gsap } from '../src/lib/gsap'
import { Payoff, FRAMES } from '../src/sections/Payoff'

afterEach(() => { setMatchMedia(() => false); vi.restoreAllMocks() })

test('four frames of one story, each with its shot and caption', () => {
  const { container } = render(<Payoff />)
  expect(FRAMES.map((f) => f.shot)).toEqual(['payoff-1', 'payoff-2', 'payoff-3', 'payoff-4'])
  const imgs = container.querySelectorAll('.payoff__frame img')
  expect(imgs).toHaveLength(4)
  imgs.forEach((img) => expect(img.getAttribute('alt')).toBeTruthy())
  for (const f of FRAMES) expect(container.textContent).toContain(f.caption)
  expect(screen.getByRole('heading', { level: 2 })).toBeTruthy()
})

test('the banner on the waiting frame names the workspace and the ask', () => {
  const { container } = render(<Payoff />)
  expect(container.querySelector('.payoff__banner')?.textContent).toContain('web')
  expect(container.querySelector('.payoff__banner')?.textContent).toContain('npm test')
})

test('reduced motion: no timeline, the frames as a still strip', () => {
  setMatchMedia((q) => q.includes('prefers-reduced-motion: reduce'))
  const spy = vi.spyOn(gsap, 'timeline')
  const { container } = render(<Payoff />)
  expect(spy).not.toHaveBeenCalled()
  expect(container.querySelector('.payoff--still')).toBeTruthy()
})
