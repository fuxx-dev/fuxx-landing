import { useRef } from 'react'
import { Shot } from '../components/Shot'
import { gsap, useGSAP } from '../lib/gsap'
import { prefersReducedMotion, useReducedMotion } from '../lib/motion'
import './payoff.css'

/** The clip's frames: real fuxx screens of one story (fuxx-cli's payoff-* scenes), in order. */
export const FRAMES = [
  { shot: 'payoff-1', caption: 'Three agents at work.' },
  { shot: 'payoff-2', caption: 'One needs you.' },
  { shot: 'payoff-3', caption: '⇧⌘U jumps right to it.' },
  { shot: 'payoff-4', caption: 'Answered. Back to work.' },
] as const

/** Seconds each frame holds (the loop is about 20 s). */
const HOLD = 4.6
const FADE = 0.5

export function Payoff() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  // One loop: each frame fades in over the last; the banner slides in on "needs you" and leaves on
  // the jump. It plays only while the section is on screen.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const tl = gsap.timeline({
        repeat: -1,
        paused: true,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
      })
      gsap.set('.payoff__frame', { autoAlpha: (i: number) => (i === 0 ? 1 : 0) })
      gsap.set('.payoff__banner', { autoAlpha: 0, x: 40 })
      FRAMES.forEach((_, i) => {
        if (i === 0) return
        tl.to(`.payoff__frame:nth-child(${i + 1})`, { autoAlpha: 1, duration: FADE }, i * HOLD)
        tl.set(`.payoff__frame:nth-child(${i})`, { autoAlpha: 0 }, i * HOLD + FADE)
      })
      tl.to('.payoff__banner', { autoAlpha: 1, x: 0, duration: 0.45, ease: 'back.out(1.6)' }, HOLD + 0.8)
      tl.to('.payoff__banner', { autoAlpha: 0, x: 40, duration: 0.3 }, 2 * HOLD)
      // Back to the first frame for the next loop.
      tl.to('.payoff__frame:nth-child(1)', { autoAlpha: 1, duration: FADE }, FRAMES.length * HOLD)
      tl.set(`.payoff__frame:nth-child(${FRAMES.length})`, { autoAlpha: 0 }, FRAMES.length * HOLD + FADE)
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className={`payoff wrap ${still ? 'payoff--still' : ''}`} aria-labelledby="payoff-title">
      <h2 id="payoff-title" className="payoff__title">Three agents. One needs you.</h2>
      <p className="payoff__lede">fuxx shows who’s working and who’s waiting, tells you when one needs a human, and one key takes you there.</p>
      <div className="payoff__stage">
        {FRAMES.map((f, i) => (
          <figure key={f.shot} className="payoff__frame">
            <Shot name={f.shot} priority={i === 0} />
            <figcaption className="payoff__caption">
              <span className="payoff__step">{i + 1}</span> {f.caption}
            </figcaption>
          </figure>
        ))}
        <div className="payoff__banner" role="presentation">
          <span className="payoff__banner-app">fuxx</span>
          <span className="payoff__banner-title">web needs you</span>
          <span className="payoff__banner-body">Claude wants to run: npm test -- --runInBand</span>
        </div>
      </div>
    </section>
  )
}
