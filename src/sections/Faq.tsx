import { useRef } from 'react'
import { faq } from '../content/faq'
import { CopyButton } from '../components/CopyButton'
import { Icon } from '../components/Icon'
import { useRevealTitles } from '../lib/reveal'
import './faq.css'

/** The questions people ask about running coding agents, each one a native disclosure (its answer stays in the page). */
export function Faq() {
  const ref = useRef<HTMLElement>(null)
  useRevealTitles(ref)
  return (
    <section ref={ref} id="faq" className="faq wrap" aria-labelledby="faq-title">
      <p className="kicker">Questions</p>
      <h2 id="faq-title" className="section-title">What people ask</h2>
      <div className="faq__list">
        {faq.map((f) => (
          <details key={f.q} className="faq__item">
            <summary className="faq__q">
              {f.q}
              <Icon name="chevronRight" size={14} className="faq__chev" />
            </summary>
            <p className="faq__a">{f.a}</p>
            {f.code && (
              <div className="faq__code">
                <code>{f.code}</code>
                <CopyButton text={f.code} label="Copy" />
              </div>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
