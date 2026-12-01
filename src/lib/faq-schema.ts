// The FAQ as schema.org FAQPage data, for search engines and AI answers that read it.
import { faq } from '../content/faq'

export function faqPage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.code ? `${f.a} ${f.code}` : f.a },
    })),
  }
}
