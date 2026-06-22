import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ScrollProgress from './components/ScrollProgress'
import Grain from './components/Grain'
import EasterEgg from './components/EasterEgg'

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-white">
      <Grain />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <EasterEgg />
    </div>
  )
}
