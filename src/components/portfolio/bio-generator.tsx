"use client"

import React, { useState } from 'react'
import { Sparkles, Copy, Check, Loader2, Wand2 } from 'lucide-react'
import { generatePersonalBios, type BioGeneratorOutput } from '@/ai/flows/ai-powered-bio-generation-flow'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'

export function BioGenerator() {
  const [loading, setLoading] = useState(false)
  const [bios, setBios] = useState<BioGeneratorOutput | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const result = await generatePersonalBios({
        fullName: "Hasnian Hyder",
        education: "Computer Science graduate from SZABIST",
        yearsOfExperience: 2,
        technicalSkills: ["web application development", "modern, scalable web apps", "React", "Next.js"],
        experienceDetails: [
          "2-month internship at Taxon Agri Business as a Client Handling Associate",
          "currently working at Artex (Karachi), involved in client hunting and lead generation"
        ],
        keyStrengths: ["combining technical skills with strong communication", "technical expertise and client-facing experience"]
      })
      setBios(result)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate bios. Please try again."
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
    toast({
      title: "Copied!",
      description: "Bio copied to clipboard successfully."
    })
  }

  return (
    <section id="bio-gen" className="py-24 bg-background border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-primary/5 text-primary mb-6">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">AI Bio Generator</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Need a professional bio for different platforms? Use this tool to instantly generate tailored versions of my profile.
            </p>
          </div>

          <Card className="shadow-2xl border-2 border-primary/5">
            <CardHeader className="text-center pb-0">
              <Button 
                onClick={handleGenerate} 
                disabled={loading}
                size="lg" 
                className="w-full sm:w-auto mx-auto bg-gradient-to-r from-primary to-accent hover:opacity-90 py-6 px-12 rounded-full text-lg shadow-lg shadow-primary/20"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating...</>
                ) : (
                  <><Wand2 className="w-5 h-5 mr-2" /> Generate My Bios Now</>
                )}
              </Button>
            </CardHeader>
            <CardContent className="pt-8">
              {!bios && !loading && (
                <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                  <p className="text-muted-foreground italic">Click the button above to generate professional bios using AI</p>
                </div>
              )}

              {loading && (
                <div className="space-y-4 py-12">
                  <div className="h-4 w-3/4 bg-slate-100 rounded animate-pulse mx-auto"></div>
                  <div className="h-4 w-1/2 bg-slate-100 rounded animate-pulse mx-auto"></div>
                  <div className="h-4 w-2/3 bg-slate-100 rounded animate-pulse mx-auto"></div>
                </div>
              )}

              {bios && !loading && (
                <Tabs defaultValue="full" className="w-full">
                  <TabsList className="grid grid-cols-3 mb-8 h-12 bg-slate-100 rounded-xl">
                    <TabsTrigger value="full" className="rounded-lg">Professional</TabsTrigger>
                    <TabsTrigger value="impactful" className="rounded-lg">Impactful</TabsTrigger>
                    <TabsTrigger value="casual" className="rounded-lg">Modern</TabsTrigger>
                  </TabsList>
                  
                  <div className="bg-slate-50 p-6 md:p-10 rounded-3xl border min-h-[200px] relative">
                    <TabsContent value="full" className="mt-0">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-headline font-bold text-lg">Full Professional Bio</h4>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => copyToClipboard(bios.fullBio, 'full')}
                          className="hover:bg-accent/10 hover:text-accent"
                        >
                          {copiedId === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <p className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">{bios.fullBio}</p>
                    </TabsContent>

                    <TabsContent value="impactful" className="mt-0">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-headline font-bold text-lg">Short & Impactful</h4>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => copyToClipboard(bios.shortAndImpactfulBio, 'impactful')}
                          className="hover:bg-accent/10 hover:text-accent"
                        >
                          {copiedId === 'impactful' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <p className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">{bios.shortAndImpactfulBio}</p>
                    </TabsContent>

                    <TabsContent value="casual" className="mt-0">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-headline font-bold text-lg">Casual & Modern</h4>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => copyToClipboard(bios.casualAndModernBio, 'casual')}
                          className="hover:bg-accent/10 hover:text-accent"
                        >
                          {copiedId === 'casual' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <p className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">{bios.casualAndModernBio}</p>
                    </TabsContent>
                  </div>
                </Tabs>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
