import { GoogleGenAI } from "@google/genai";
import { EventDetails } from "../types";

const GEMINI_MODEL = 'gemini-3-pro-image-preview';

const BRAND_GUIDELINES = `
5.1 COLOR PALETTE
NAVY_BLUE: #0d3063 | PANTONE 289 C | RGB(13,48,99) | PSYCHOLOGY: Trust, authority
MEDIUM_BLUE: #1e448f | PANTONE 7685 C | RGB(30,68,143) | PSYCHOLOGY: Clarity, professionalism
SKY_BLUE: #199dd9 | PANTONE 2995 C | RGB(25,157,217) | PSYCHOLOGY: Innovation, openness
VIBRANT_ORANGE: #e85525 | PANTONE 1665 C | RGB(232,85,37) | PSYCHOLOGY: Energy, action, urgency
BRIGHT_YELLOW: #f7ae19 | PANTONE 7549 C | RGB(247,174,25) | PSYCHOLOGY: Progress, optimism

5.2 GRADIENT APPLICATIONS
CTA_BUTTONS: Navy #0d3063 to Medium Blue #1e448f (horizontal, left to right)
HEADERS: Sky Blue #199dd9 to Navy #0d3063 (diagonal, top-left to bottom-right)
ACCENTS: Orange #e85525 to Yellow #f7ae19 (for urgency elements)

5.3 TYPOGRAPHY
PRIMARY_FONT: Satoshi | WEIGHTS: Regular 400, Medium 500, Bold 700, Black 900
SECONDARY_FONT: Helvetica Neue | WEIGHTS: Regular, Medium, Bold
HEADLINE_SIZE: 32-48px depending on context
BODY_SIZE: 14-18px
CTA_SIZE: 16-20px bold

5.4 IMAGE PROTOCOL
COLORS: Apply brand palette to backgrounds, overlays, accents
AESTHETIC: Clinical, hands-on (gloved hands, syringes, vials, stem cell imagery)
`;

// Helper to convert file to base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type || 'image/png',
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const buildPrompt = (details: EventDetails, regenerationReason?: string, customPrompt?: string): string => {
  const languagePrompt = details.language === 'English' 
    ? 'Keep text in English or translate to English if needed.'
    : details.language === 'Portuguese'
    ? 'TRANSLATE TO PORTUGUESE (Brasil/Portugal context appropriately): If text is in English/Spanish, translate to natural Portuguese.'
    : 'TRANSLATE TO LATAM SPANISH: If text is in English, transcreate to natural Spanish.';

  // Logic for certifications/promotion
  let promotionInstructions = '';
  
  if (details.promotionType === 'Ticket Sales') {
    promotionInstructions = `
CHANGE - TEXT CONTENT (TICKET SALES FOCUS):
- Sub Headline: "${details.subHeadline || 'Global Summit'}"
- Focus: Emphasize the EVENT ITSELF, not a specific course.
- Call to Action: "REGISTER NOW" (Strong, urgent)
- Remove: Detailed lists of included certifications if they clutter the design.
    `;
  } else if (details.promotionType === 'Certification Sales') {
    promotionInstructions = `
CHANGE - TEXT CONTENT (CERTIFICATION LIST FOCUS):
- Sub Headline: "Certification Tracks"
- List Content: Replace existing list with EXACTLY:
${details.certifications.map(c => `  • ${c}`).join('\n')}
- Call to Action: "GET CERTIFIED" / "CERTIFÍCATE AHORA"
    `;
  } else {
    // Specific track selected
    promotionInstructions = `
CHANGE - TEXT CONTENT (SPECIFIC TRACK FOCUS):
- Main Headline: "${details.promotionType}"
- Sub Headline: "Official Certification Course"
- Focus: Make this specific track name prominent and central.
- Call to Action: "ENROLL NOW" / "INSCRÍBETE"
    `;
  }

  const regenerationInstruction = regenerationReason || customPrompt
    ? `
********************************************************************************
REGENERATION REQUEST - FIX THE FOLLOWING ISSUES:
${regenerationReason ? `ISSUE TO FIX: ${regenerationReason}` : ''}
${customPrompt ? `USER INSTRUCTION: ${customPrompt}` : ''}
********************************************************************************
    `
    : '';

  const extraInstructions = details.extraInstructions
    ? `
EXTRA INSTRUCTIONS:
${details.extraInstructions}
    `
    : '';

  return `
EDIT THIS IMAGE:

${regenerationInstruction}

KEEP UNCHANGED:
- Overall layout structure (unless cluttered)
- Footer with www.issca.com and phone number (+1 754 799 4946)
- Conference photography (unless it clashes with the city context)

CHANGE - COLORS (BRAND GUIDELINES):
- Palette: Navy Blue (#0d3063), Sky Blue (#199dd9), Vibrant Orange (#e85525)
- Backgrounds: Use Navy/Sky Blue gradients.
- Accents: Use Orange for urgency/CTAs.
- Text: White or high-contrast against dark backgrounds.

CHANGE - LOCATION & DATE:
- City: "${details.city.toUpperCase()}"
- Country: "${details.country.toUpperCase()}"
- Date: "${details.date.toUpperCase()}"
- Venue: "${details.venue ? details.venue.toUpperCase() : ''}"
- Flag: Replace existing flag with ${details.flag} (${details.country} flag).

${promotionInstructions}

CHANGE - LANGUAGE (${details.language.toUpperCase()}):
- ${languagePrompt}
- Ensure all dates and locations are localized (e.g., "March" -> "Marzo" if Spanish).

CHANGE - LOGO & BRANDING:
- Use the provided high-res logo image exactly as it is. The provided logo already contains the event number.
- CRITICAL: DO NOT write text like "ISSCA ${details.eventNumber}: ${details.city}" or "${details.name}" anywhere on the image. Rely entirely on the provided logo for the event branding.

OUTPUT RULES:
- Use Satoshi or Helvetica Neue fonts.
- Ensure text is legible and high-contrast.
- Maintain a professional, medical/scientific aesthetic.
- CRITICAL: No information or text lines should be repetitive on the image. Ensure all text is concise and unique.
${extraInstructions}
`;
};

export const generateEventFlyer = async (
  imageFile: File,
  logoFile: File | null,
  details: EventDetails,
  regenerationReason?: string,
  customPrompt?: string
): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API Key not found in environment variables");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Prepare parts
    // Note: The order of parts matters. Text prompt usually comes last or first.
    // Let's put image first, then logo, then text prompt.
    
    const parts: any[] = [];
    
    // 1. Template Image
    const templatePart = await fileToGenerativePart(imageFile);
    parts.push(templatePart);

    // 2. Logo Image (if exists)
    if (logoFile) {
      const logoPart = await fileToGenerativePart(logoFile);
      parts.push(logoPart);
    }
    
    // 3. Text Prompt
    const prompt = buildPrompt(details, regenerationReason, customPrompt);
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: parts
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    const respParts = response.candidates?.[0]?.content?.parts;
    if (respParts) {
      for (const part of respParts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated in response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
