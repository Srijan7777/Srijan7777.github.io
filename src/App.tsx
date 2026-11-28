import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Experience />
        <Education />
        <Stack />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
