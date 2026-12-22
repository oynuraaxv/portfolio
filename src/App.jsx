import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Playground from './components/Playground.jsx'
import { About, Directions, Skills, Contact } from './components/Sections.jsx'
import Project from './components/Project.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <main>
        <Playground />
        <About />
        <Directions />
        <Skills />
        <Project />
      </main>
      <Contact />
    </>
  )
}
