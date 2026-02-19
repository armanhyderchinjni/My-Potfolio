"use client"

import React, { useState } from 'react'
import { Send, Mail, MapPin, Linkedin, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from '@/hooks/use-toast'
import Link from 'next/link'

export function Contact() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      })
      const target = e.target as HTMLFormElement
      target.reset()
    }, 1500)
  }

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6">Let's Connect</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Have a project in mind or just want to say hi? I'm always open to discussing 
                new opportunities and creative ideas.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-primary border">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium uppercase">Email Me</p>
                    <p className="text-lg font-bold">hasnianhyder@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent border">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium uppercase">Location</p>
                    <p className="text-lg font-bold">Karachi, Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="w-12 h-12 rounded-xl" asChild>
                  <Link href="#"><Linkedin className="w-5 h-5" /></Link>
                </Button>
                <Button variant="outline" size="icon" className="w-12 h-12 rounded-xl" asChild>
                  <Link href="#"><Github className="w-5 h-5" /></Link>
                </Button>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl shadow-primary/5 border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Name</label>
                    <Input placeholder="Your Name" required className="rounded-xl border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Email</label>
                    <Input type="email" placeholder="Email Address" required className="rounded-xl border-slate-200" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Subject</label>
                  <Input placeholder="How can I help?" required className="rounded-xl border-slate-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Message</label>
                  <Textarea placeholder="Your message here..." required className="min-h-[150px] rounded-xl border-slate-200" />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 font-bold text-lg"
                >
                  {loading ? "Sending..." : "Send Message"}
                  {!loading && <Send className="w-5 h-5 ml-2" />}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
