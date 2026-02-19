import React from 'react'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const experiences = [
  {
    company: "Artex",
    location: "Karachi",
    role: "Client Acquisition & Lead Generation",
    period: "Present",
    description: "Driving business growth through client hunting and acquisition while leveraging technical understanding to bridge gaps.",
    bullets: ["Client hunting & lead generation", "Business communication", "Technical requirement analysis"]
  },
  {
    company: "Taxon Agri Business",
    location: "Internship",
    role: "Client Handling Associate",
    period: "2 Months",
    description: "Successfully handled client relationships and helped align technical product features with business needs.",
    bullets: ["Client requirements gathering", "Cross-team communication", "Market research"]
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">Professional Journey</h2>
          <p className="text-muted-foreground">My evolution from a CS graduate to a multi-faceted professional handling both code and clients.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background z-10 hidden md:block"></div>

                <div className="w-full md:w-1/2">
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-background/50 backdrop-blur">
                    <CardContent className="p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                          {exp.role}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {exp.period}
                        </div>
                      </div>

                      <h3 className="text-2xl font-headline font-bold mb-2">{exp.company}</h3>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" /> {exp.location}
                      </div>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <div className="w-full md:w-1/2 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
