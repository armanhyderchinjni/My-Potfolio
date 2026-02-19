import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, Github, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const projects = [
  {
    id: "project-1",
    title: "Launchpad Dashboard",
    category: "Full Stack Web App",
    description: "A centralized dashboard for managing business leads and client interactions with real-time analytics.",
    tags: ["Next.js", "Firebase", "TailwindCSS"],
    links: { github: "#", live: "#" }
  },
  {
    id: "project-2",
    title: "EcoConnect Marketplace",
    category: "E-Commerce",
    description: "Built for Taxon Agri Business during internship to connect local suppliers with agricultural clients.",
    tags: ["React", "Node.js", "PostgreSQL"],
    links: { github: "#", live: "#" }
  },
  {
    id: "project-3",
    title: "ClientAcquire AI",
    category: "Business Tool",
    description: "An automated tool for client hunting and lead validation using modern web scraping techniques.",
    tags: ["TypeScript", "Puppeteer", "Express"],
    links: { github: "#", live: "#" }
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,_#fff_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">Featured Work</h2>
            <p className="text-primary-foreground/70 text-lg">A selection of web applications and tools that demonstrate my technical expertise and problem-solving abilities.</p>
          </div>
          <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white rounded-full">
            View All Projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const img = PlaceHolderImages.find(p => p.id === project.id)
            return (
              <div key={project.id} className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image 
                    src={img?.imageUrl || "https://picsum.photos/seed/project/800/600"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={img?.imageHint || "web dashboard"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Button size="icon" variant="secondary" className="rounded-full" asChild>
                      <Link href={project.links.github}><Github className="w-5 h-5" /></Link>
                    </Button>
                    <Button size="icon" variant="accent" className="rounded-full" asChild>
                      <Link href={project.links.live}><ExternalLink className="w-5 h-5 text-white" /></Link>
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-accent" />
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">{project.category}</span>
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-3">{project.title}</h3>
                  <p className="text-sm text-primary-foreground/70 mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-tight">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
