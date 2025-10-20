import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const isArabic = (text: string): boolean => /[\u0600-\u06FF]/.test(text);

function getPlatformSpecificInstructions(platforms: string[]): string {
    const instructions: string[] = [];
    const otherPlatforms = platforms.filter(p => p !== 'Medium');
    if (otherPlatforms.includes('LinkedIn')) instructions.push('For LinkedIn, maintain a professional and insightful tone, using business-appropriate language.');
    if (otherPlatforms.includes('Pinterest')) instructions.push('For Pinterest, make the description visually descriptive, engaging, and inspiring, encouraging users to click through.');
    if (otherPlatforms.includes('Twitter')) instructions.push('For Twitter, ensure the content is concise and punchy (under 280 characters) and include 2-3 relevant hashtags.');
    return instructions.join(' ');
}

export async function generateContent(prompt: string, websiteLink: string, platforms: string[]): Promise<{ socialPost: string; mediumArticle: string }> {
  const language = isArabic(prompt) ? 'Arabic' : 'English';
  
  let fullPrompt: string;
  let modelToUse = 'gemini-2.5-flash'; // Default model
  const SEPARATOR = "---SOCIAL_POST_SEPARATOR---";

  if (platforms.includes('Medium')) {
    modelToUse = 'gemini-2.5-pro'; // Use a more powerful model for long-form content
    const otherPlatforms = platforms.filter(p => p !== 'Medium');
    const platformInstructions = getPlatformSpecificInstructions(otherPlatforms);
    
    fullPrompt = `You are a multilingual content writer and social media expert. Your task is to generate both a long-form article and a short social media post.

**Topic:** "${prompt}"
**Target Language:** ${language}
**Link to include:** "${websiteLink}"

**Instructions:**
1.  **Strict Requirement:** First, you must write a long-form article for Medium that is **approximately 2000 words** in length. It is critical that the article is comprehensive, well-researched, and detailed. It must have a clear introduction, multiple body paragraphs exploring different facets of the topic, and a strong conclusion. **Use Markdown extensively for formatting** (e.g., '#', '##' for headings, '*' for bold/italics, numbered lists, and bullet points).
2.  After writing the full article, insert a separator line: "${SEPARATOR}".
3.  After the separator, write a separate, short, and captivating social media post to promote the article. ${otherPlatforms.length > 0 ? `This post should be tailored for: ${otherPlatforms.join(', ')}. ${platformInstructions}` : ''} The post must include the website link. **Use Markdown for emphasis** (like bolding key phrases with *text*).
4.  Write everything in **${language}**.
5.  The final output must contain the article, the separator, and then the social media post.
`;
  } else {
    const platformInstructions = getPlatformSpecificInstructions(platforms);
    fullPrompt = `You are a multilingual social media marketing expert. Your task is to create a captivating social media post.

**Topic:** "${prompt}"
**Target Language:** ${language}
**Target Platforms:** ${platforms.join(', ')}
**Link to include:** "${websiteLink}"

**Instructions:**
1. Write the entire post in **${language}**.
2. Tailor the tone and style for the specified platforms. ${platformInstructions}
3. **Use Markdown for emphasis** (like bolding key phrases with *text*).
4. Naturally incorporate the link towards the end of the post.
5. The final output must be a single, cohesive post ready for publication.
`;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelToUse, // Use the selected model
      contents: fullPrompt,
      config: {
        // Increased temperature for more creative long-form content
        temperature: 0.8 
      }
    });

    const text = response.text;

    if (platforms.includes('Medium')) {
      const parts = text.split(SEPARATOR);
      if (parts.length === 2) {
        return { mediumArticle: parts[0].trim(), socialPost: parts[1].trim() };
      }
      // Fallback if separator is missing
      return { mediumArticle: text, socialPost: `Read our latest article on ${prompt}: ${websiteLink}` };
    }

    return { socialPost: text, mediumArticle: '' };

  } catch (error) {
    console.error("Error generating content:", error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown API error occurred.';
    throw new Error(`Content generation failed. Reason: ${errorMessage}`);
  }
}


export async function generateImage(prompt: string): Promise<string> {
    const fullPrompt = `A professional, high-quality social media marketing image representing: ${prompt}. Photorealistic, vibrant, and eye-catching.`;
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        return response.generatedImages[0].image.imageBytes;
    } else {
        throw new Error("The API did not return an image. The prompt might have been blocked for safety reasons.");
    }

  } catch (error) {
    console.error("Error generating image:", error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown API error occurred.';
    throw new Error(`Image generation failed. Reason: ${errorMessage}`);
  }
}