import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { Experience } from '@/components/portfolio/experience'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { BioGenerator } from '@/components/portfolio/bio-generator'
import { Contact } from '@/components/portfolio/contact'
import { Toaster } from '@/components/ui/toaster'
import { Rocket } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <BioGenerator />
      <Contact />
      
      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg">
                <Rocket className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tight">Hyder's Launchpad</span>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Hasnian Hyder. Built with Next.js & AI.
            </p>

            <div className="flex gap-8">
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">LinkedIn</a>
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">GitHub</a>
              <a href="#" className="text-sm font-medium hover:text-accent transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
      <Toaster />
    </main>
  )
}
