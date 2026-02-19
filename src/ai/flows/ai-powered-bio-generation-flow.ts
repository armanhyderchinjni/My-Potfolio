'use server';
/**
 * @fileOverview An AI-powered bio generator that creates various versions of personal bios based on user inputs.
 *
 * - generatePersonalBios - A function that generates personal bios.
 * - BioGeneratorInput - The input type for the generatePersonalBios function.
 * - BioGeneratorOutput - The return type for the generatePersonalBios function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const BioGeneratorInputSchema = z.object({
  fullName: z.string().describe('The full name of the individual.'),
  education: z.string().describe('Details about the individual\'s education, e.g., "Computer Science graduate from SZABIST".'),
  yearsOfExperience: z.number().describe('Number of years of experience in web application development.'),
  technicalSkills: z.array(z.string()).describe('A list of technical skills, e.g., "web application development", "modern, scalable web apps".'),
  experienceDetails: z.array(z.string()).describe('A list of professional experience details, including internships and current roles, e.g., "2-month internship at Taxon Agri Business as a Client Handling Associate", "currently working at Artex (Karachi), where I’m involved in client hunting and lead generation".'),
  keyStrengths: z.array(z.string()).describe('A list of key strengths and unique selling points, e.g., "combining technical skills with strong communication", "technical expertise and client-facing experience".'),
});
export type BioGeneratorInput = z.infer<typeof BioGeneratorInputSchema>;

// Output Schema
const BioGeneratorOutputSchema = z.object({
  fullBio: z.string().describe('A detailed personal bio, suitable for a comprehensive introduction.'),
  shortAndImpactfulBio: z.string().describe('A short, impactful bio, ideal for homepage intros or LinkedIn About sections.'),
  casualAndModernBio: z.string().describe('A slightly informal and contemporary bio, best suited for personal portfolios.'),
});
export type BioGeneratorOutput = z.infer<typeof BioGeneratorOutputSchema>;

export async function generatePersonalBios(input: BioGeneratorInput): Promise<BioGeneratorOutput> {
  return bioGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'bioGeneratorPrompt',
  input: {schema: BioGeneratorInputSchema},
  output: {schema: BioGeneratorOutputSchema},
  prompt: `You are an expert bio writer. Your task is to craft three distinct versions of a personal bio based on the provided professional details.\n\n**Full Name:** {{{fullName}}}\n**Education:** {{{education}}}\n**Years of Experience in Web Application Development:** {{{yearsOfExperience}}} years\n\n**Technical Background:**\n{{#each technicalSkills}}- {{{this}}}\n{{/each}}\n\n**Professional Experience & Client-Facing Skills:**\n{{#each experienceDetails}}- {{{this}}}\n{{/each}}\n\n**Key Strengths:**\n{{#each keyStrengths}}- {{{this}}}\n{{/each}}\n\nPlease generate the following three versions of the bio, ensuring they are polished, engaging, and suitable for their intended platforms:\n\n1.  **Full Bio:** A comprehensive and professional bio.\n2.  **Short & Impactful Bio:** A concise and powerful bio, best for homepage introductions or LinkedIn About sections.\n3.  **Casual & Modern Bio:** A slightly informal and contemporary bio, ideal for personal portfolios.\n\nEnsure the output is a JSON object matching the BioGeneratorOutputSchema.`,
});

const bioGeneratorFlow = ai.defineFlow(
  {
    name: 'bioGeneratorFlow',
    inputSchema: BioGeneratorInputSchema,
    outputSchema: BioGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
