"use client"

import React from 'react'
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart"
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts"
import { MessageSquare, Target, Users, Layout } from 'lucide-react'

const techSkills = [
  { subject: 'React/Next.js', A: 90, fullMark: 100 },
  { subject: 'TypeScript', A: 85, fullMark: 100 },
  { subject: 'Node.js', A: 80, fullMark: 100 },
  { subject: 'UI/UX Design', A: 75, fullMark: 100 },
  { subject: 'Database', A: 82, fullMark: 100 },
  { subject: 'Lead Gen', A: 88, fullMark: 100 },
]

const softSkills = [
  { icon: <MessageSquare className="w-5 h-5" />, title: "Communication", desc: "Expert in bridging tech-business gaps." },
  { icon: <Target className="w-5 h-5" />, title: "Client Hunting", desc: "Skilled in lead generation & acquisition." },
  { icon: <Users className="w-5 h-5" />, title: "Collaboration", desc: "Thrives in cross-functional team environments." },
  { icon: <Layout className="w-5 h-5" />, title: "Requirement Analysis", desc: "Translating business needs to features." },
]

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6">Expertise & Skills</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              I bring a unique combination of technical prowess and client-facing skills. 
              My background in Computer Science allows me to build robust systems, while my 
              business development experience ensures those systems meet real-world needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {softSkills.map((skill, i) => (
                <div key={i} className="p-5 rounded-2xl border border-border bg-card hover:border-accent transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all">
                    {skill.icon}
                  </div>
                  <h3 className="font-headline font-bold mb-2">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden h-[450px]">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent"></div>
            <h3 className="text-center font-headline font-bold text-xl mb-8">Technical Proficiency</h3>
            
            <ChartContainer 
              config={{ A: { label: 'Skill Level', color: 'hsl(var(--accent))' } }} 
              className="h-[350px] w-full"
              useResponsiveContainer={false}
            >
              <RadarChart 
                data={techSkills} 
                cx="50%" 
                cy="50%" 
                outerRadius="80%" 
                width={600} 
                height={350}
              >
                <PolarGrid stroke="hsl(var(--muted-foreground))" strokeOpacity={0.2} />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 500 }}
                />
                <Radar
                  name="Skill"
                  dataKey="A"
                  stroke="hsl(var(--accent))"
                  fill="hsl(var(--accent))"
                  fillOpacity={0.5}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
              </RadarChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    </section>
  )
}