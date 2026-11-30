import { createRoot } from 'react-dom/client'
import { BackToTop } from '@/components/BackToTop'
import { SiteHeader } from '@/components/SiteHeader'
import { MotionProvider } from '@/motion/MotionProvider'
import { About, Contact, Education, Experience, Footer } from '@/sections/Content'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'
import '@/index.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('No #root element in index.html')

createRoot(rootElement).render(
  <MotionProvider>
    <a
      href="#main"
      className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
    >
      Skip to content
    </a>
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  </MotionProvider>,
)
