import { faq } from '../src/content/faq'
import { byId, inventory } from '../src/content/inventory'
import { faqPage } from '../src/lib/faq-schema'
import { llmsText } from '../src/lib/llms'

test('every answer rests only on inventory entries', () => {
  for (const f of faq) {
    expect(f.rests.length, f.q).toBeGreaterThan(0)
    for (const id of f.rests) expect(byId.has(id), `${f.q}: ${id}`).toBe(true)
  }
})

test('the FAQPage data carries every question and its answer', () => {
  const page = faqPage()
  expect(page['@type']).toBe('FAQPage')
  expect(page.mainEntity.map((e) => e.name)).toEqual(faq.map((f) => f.q))
  for (const [i, e] of page.mainEntity.entries()) expect(e.acceptedAnswer.text).toContain(faq[i].a)
})

test('llms.txt lists the questions and every capability', () => {
  const text = llmsText()
  expect(text.startsWith('# fuxx\n')).toBe(true)
  for (const f of faq) expect(text).toContain(`### ${f.q}`)
  for (const c of inventory) expect(text).toContain(c.text)
})
