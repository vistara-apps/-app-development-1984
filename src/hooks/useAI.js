import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAI() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateLoreSnippet = useCallback(async (traits, type = 'snippet') => {
    setIsGenerating(true);
    setError(null);

    try {
      const prompt = type === 'snippet' 
        ? `Create a short, engaging fantasy lore snippet (2-3 sentences) for an NFT character with these traits: ${traits}. Make it mysterious and captivating, highlighting what makes this character unique.`
        : `Expand this NFT character's story into a detailed backstory (4-6 sentences): ${traits}. Include their origin, powers, and potential destiny. Make it epic and marketable.`;

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a master storyteller specializing in creating compelling fantasy lore for NFT characters. Your stories should be concise, engaging, and highlight the unique value of each character.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: type === 'snippet' ? 150 : 300,
        temperature: 0.8,
      });

      const generatedText = completion.choices[0]?.message?.content || 'A legendary character awaits their story...';
      return generatedText.trim();
    } catch (err) {
      const errorMessage = err.message || 'Failed to generate lore. Please try again.';
      setError(errorMessage);
      
      // Return demo content for development
      if (type === 'snippet') {
        return `Born from the ethereal mists of the Shadowrealm, this legendary warrior carries the essence of ${traits}. Their destiny intertwines with ancient prophecies, marking them as a beacon of hope in dark times.`;
      } else {
        return `Deep in the forgotten archives of the Crystal Citadel, ancient texts speak of a chosen one bearing the marks of ${traits}. Forged by celestial fires and tempered by trials beyond mortal comprehension, they possess abilities that defy the natural order. Legends whisper that their awakening signals the beginning of a new age, where the boundaries between realms grow thin and destiny calls to those brave enough to answer.`;
      }
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return { generateLoreSnippet, isGenerating, error };
}