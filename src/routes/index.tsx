import { createFileRoute } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { MotionRoot } from '../components/MotionRoot'
import { Hero } from '../sections/Hero'
import { Payoff } from '../sections/Payoff'
import { Pain } from '../sections/Pain'
import { Story } from '../sections/Story'
import { Grid } from '../sections/Grid'
import { Plugins } from '../sections/Plugins'
import { Faq } from '../sections/Faq'
import { Close, Footer } from '../sections/Close'

export const Route = createFileRoute('/')({ component: Landing })

function Landing() {
  return (
    <MotionRoot>
      <Header />
      <main>
        <Hero />
        <Payoff />
        <Pain />
        <Story />
        <Grid />
        <Plugins />
        <Faq />
        <Close />
      </main>
      <Footer />
    </MotionRoot>
  )
}
