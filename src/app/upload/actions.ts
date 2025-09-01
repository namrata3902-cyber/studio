'use server';

import { suggestTags, type SuggestTagsInput } from '@/ai/flows/ai-tagging-assistant';

export async function getSuggestedTags(input: SuggestTagsInput) {
  try {
    const result = await suggestTags(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('AI tagging failed:', error);
    return { success: false, error: 'Failed to get suggestions from AI.' };
  }
}
