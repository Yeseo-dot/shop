import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { image, budget } = await req.json();

    if (!image) {
      return NextResponse.json({ error: 'Image is required' }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: 'ANTHROPIC_API_KEY is not configured in .env.local' }, { status: 500 });
    }

    // Extract base64 data
    const base64Data = image.split(',')[1];
    const mediaType = image.split(';')[0].split(':')[1] || 'image/jpeg';

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: `You are a fashion expert. Analyze the provided outfit image. Extract the main fashion items (e.g., top, bottom, shoes, accessories). For each item, identify its type, color, and style. Return the result strictly as a JSON object with this structure: { "items": [{ "type": string, "color": string, "style": string }] }. Do not include any other text or markdown formatting outside the JSON.`,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
                data: base64Data,
              },
            },
            {
              type: 'text',
              text: 'Analyze this outfit and return the JSON.',
            }
          ],
        }
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    const responseText = textContent?.type === 'text' ? textContent.text : '{}';
    
    let analysisData;
    try {
      // Extract JSON if it's wrapped in markdown code blocks
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      analysisData = JSON.parse(jsonMatch ? jsonMatch[0] : responseText);
    } catch (e) {
      console.error("Failed to parse Claude response as JSON", responseText);
      return NextResponse.json({ error: 'Failed to parse analysis result' }, { status: 500 });
    }

    // Distribute budget equally among items
    const itemsCount = analysisData.items?.length || 1;
    const allocatedBudget = budget > 0 ? Math.floor(budget / itemsCount) : 0;

    const itemsWithBudget = (analysisData.items || []).map((item: any) => ({
      ...item,
      allocatedBudget,
    }));

    return NextResponse.json({ items: itemsWithBudget });

  } catch (error: any) {
    console.error('Error analyzing outfit:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}
