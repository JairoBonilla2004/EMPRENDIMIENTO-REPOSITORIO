import { MotionConfig } from 'framer-motion'
import { Contact, FAQ, Footer } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Audience, Benefits, Problem, Process, Product, Validation } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Product />
        <Benefits />
        <Process />
        <Validation />
        <Audience />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </MotionConfig>
  )
}
