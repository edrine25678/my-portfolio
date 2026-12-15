import { useEffect, useState } from 'react'
import { Admin } from './admin/Admin'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { ContentProvider } from './ContentProvider'
import { useContent } from './content-context'

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return hash
}

function Site() {
  const { content } = useContent()

  useEffect(() => {
    document.title = `${content.profile.name} — Developer & Designer`
  }, [content.profile.name])

  return (
    <div className="bg-zinc-950 text-zinc-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function AdminRoute() {
  const { content } = useContent()

  useEffect(() => {
    document.title = `Admin · ${content.profile.name}`
  }, [content.profile.name])

  return <Admin />
}

function Router() {
  const hash = useHashRoute()
  return hash.startsWith('#/admin') ? <AdminRoute /> : <Site />
}

function App() {
  return (
    <ContentProvider>
      <Router />
    </ContentProvider>
  )
}

export default App
