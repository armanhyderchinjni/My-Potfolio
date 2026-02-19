"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Terminal, Briefcase, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-pic')

  return (
    <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-primary/10 blur-[100px] rounded-full -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Available for new projects
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold leading-tight">
              Building Digital <br />
              <span className="gradient-text">Experiences</span> with <br />
              Precision.
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Hi, I'm <span className="text-foreground font-semibold">Hasnian Hyder</span>. A CS graduate from SZABIST and a web developer focused on creating scalable solutions that bridge the gap between technology and business.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 glass-card rounded-xl">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Education</p>
                  <p className="text-sm font-medium">BSCS from SZABIST</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 glass-card rounded-xl">
                <div className="p-2 bg-accent/10 rounded-lg text-accent">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Experience</p>
                  <p className="text-sm font-medium">2+ Years Professional</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg py-6 px-8 rounded-full">
                <Link href="#projects" className="flex items-center gap-2">
                  View My Work <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg py-6 px-8 rounded-full">
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end animate-fadeIn delay-200">
            <div className="relative w-full max-w-md aspect-square">
              {/* Image Border/Frame */}
              <div className="absolute inset-0 border-2 border-primary/20 rounded-3xl -rotate-6 transition-transform hover:rotate-0 duration-500"></div>
              <div className="absolute inset-0 border-2 border-accent/30 rounded-3xl rotate-3 transition-transform hover:rotate-0 duration-500"></div>
              
              <div className="relative h-full w-full bg-slate-200 rounded-3xl overflow-hidden shadow-2xl animate-float">
                <Image 
                  src={profileImg?.imageUrl || "https://picsum.photos/seed/profile/600/600"}
                  alt="Hasnian Hyder"
                  fill
                  className="object-cover"
                  data-ai-hint="professional headshot"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Tech Tag */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl flex items-center gap-3 animate-float animation-delay-500">
                <div className="p-2 bg-yellow-500/20 rounded-lg">
                  <Terminal className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tech Stack</p>
                  <p className="text-sm font-bold font-headline">Full-Stack Dev</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
