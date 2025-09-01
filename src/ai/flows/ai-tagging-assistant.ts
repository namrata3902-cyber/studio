'use server';

/**
 * @fileOverview An AI tagging assistant for 3D models.
 *
 * - suggestTags - A function that suggests relevant tags for a 3D model based on its attributes and description.
 * - SuggestTagsInput - The input type for the suggestTags function.
 * - SuggestTagsOutput - The return type for the suggestTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTagsInputSchema = z.object({
  modelAttributes: z
    .string()
    .describe('The attributes of the 3D model (e.g., polygon count, file size, dimensions).'),
  description: z.string().describe('A textual description of the 3D model.'),
});
export type SuggestTagsInput = z.infer<typeof SuggestTagsInputSchema>;

const SuggestTagsOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the 3D model.'),
  reasoning: z.string().describe('The AI reasoning for suggesting these tags.'),
});
export type SuggestTagsOutput = z.infer<typeof SuggestTagsOutputSchema>;

export async function suggestTags(input: SuggestTagsInput): Promise<SuggestTagsOutput> {
  return suggestTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTagsPrompt',
  input: {schema: SuggestTagsInputSchema},
  output: {schema: SuggestTagsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant tags for 3D models.

  Based on the model attributes and description provided, suggest a list of tags that would help users discover the model.
  Also provide a short explanation of why each tag is suggested.

  Model Attributes: {{{modelAttributes}}}
  Description: {{{description}}}

  Format the output as a JSON object with a 'tags' array and a 'reasoning' field.
  `,
});

const suggestTagsFlow = ai.defineFlow(
  {
    name: 'suggestTagsFlow',
    inputSchema: SuggestTagsInputSchema,
    outputSchema: SuggestTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
