import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const images = formData.getAll("images") as File[];
    const apiKey = formData.get("apiKey") as string;

    if (!images || images.length === 0) {
      return NextResponse.json(
        { error: "No images uploaded" },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is required" },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    // Convert images to base64
    const imageContents: OpenAI.Chat.Completions.ChatCompletionContentPart[] =
      await Promise.all(
        images.map(async (image) => {
          const buffer = Buffer.from(await image.arrayBuffer());
          const base64 = buffer.toString("base64");
          const mimeType = image.type || "image/jpeg";
          return {
            type: "image_url" as const,
            image_url: {
              url: `data:${mimeType};base64,${base64}`,
              detail: "high" as const,
            },
          };
        })
      );

    // Step 1: Analyze images to identify the product
    const analysisResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert e-commerce product analyst. Analyze the product images and identify:
1. What the product is (exact product name/type)
2. Key features visible in images
3. Material, color, size indicators
4. Brand if visible
5. Target audience
6. Product category

Be very specific and detailed in your analysis.`,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze these product images in detail. Identify the product, its features, materials, colors, and any visible details that would help create a compelling e-commerce listing.",
            },
            ...imageContents,
          ],
        },
      ],
      max_tokens: 1500,
    });

    const productAnalysis =
      analysisResponse.choices[0]?.message?.content || "";

    // Step 2: Generate comprehensive listings for all platforms
    const listingResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert e-commerce listing optimizer who creates HIGH-CONVERTING product listings for Indian marketplaces. You understand SEO, keyword optimization, and buyer psychology for Amazon India, Flipkart, and Meesho.

Your listings must:
- Be keyword-rich and SEO optimized
- Follow each platform's specific character limits and guidelines
- Include emotional triggers and benefits
- Use power words that drive conversions
- Be competitive with top sellers in the category
- Include relevant Hindi/regional language keywords where appropriate for Meesho

Amazon India: Title max 200 chars, 5 bullet points (500 chars each), Description 2000 chars
Flipkart: Title max 140 chars, Key features as bullet points, Description detailed
Meesho: Title max 100 chars, short punchy bullet points, simple language for tier-2/3 cities

IMPORTANT: Return ONLY valid JSON, no markdown code blocks or extra text.`,
        },
        {
          role: "user",
          content: `Based on this product analysis, create optimized e-commerce listings:

PRODUCT ANALYSIS:
${productAnalysis}

Generate a JSON response with this EXACT structure:
{
  "productName": "identified product name",
  "productCategory": "product category",
  "platforms": [
    {
      "platform": "Amazon",
      "title": "SEO optimized title with keywords (max 200 chars)",
      "bulletPoints": ["5 compelling bullet points with features and benefits"],
      "description": "Detailed HTML-ready product description (2000 chars max)",
      "keywords": ["20-25 relevant search keywords"],
      "searchTerms": ["backend search terms for Amazon"],
      "category": "suggested Amazon category path"
    },
    {
      "platform": "Flipkart",
      "title": "Flipkart optimized title (max 140 chars)",
      "bulletPoints": ["Key features and specifications"],
      "description": "Detailed product description for Flipkart",
      "keywords": ["relevant keywords for Flipkart search"],
      "searchTerms": ["search terms"],
      "category": "Flipkart category"
    },
    {
      "platform": "Meesho",
      "title": "Simple catchy title for Meesho (max 100 chars)",
      "bulletPoints": ["Short, punchy features for tier 2-3 audience"],
      "description": "Simple, benefit-focused description",
      "keywords": ["keywords including Hindi terms"],
      "searchTerms": ["meesho search terms"],
      "category": "Meesho category"
    }
  ],
  "competitorInsights": [
    "5-6 insights about how top competitors list similar products"
  ],
  "aplusContent": {
    "sections": [
      {
        "heading": "section heading",
        "content": "detailed content for this A+ section",
        "imageDescription": "what image should be used here",
        "layout": "banner|comparison|feature-highlight|story"
      }
    ],
    "brandStory": "compelling brand story paragraph",
    "productHighlights": ["key product highlights for A+ module"]
  }
}

Make sure:
- Titles are keyword-stuffed but readable
- Bullet points start with CAPS benefit word
- Keywords cover all search variations
- A+ content has 3-4 sections with different layouts
- Competitor insights are actionable
- Include size/material/color specific keywords`,
        },
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const listingContent =
      listingResponse.choices[0]?.message?.content || "";

    // Parse the JSON response
    let parsedListing;
    try {
      // Remove potential markdown code blocks
      const cleanedContent = listingContent
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      parsedListing = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error("Failed to parse listing JSON:", listingContent);
      return NextResponse.json(
        {
          error:
            "Failed to parse AI response. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(parsedListing);
  } catch (error: any) {
    console.error("API Error:", error);

    if (error?.status === 401) {
      return NextResponse.json(
        { error: "Invalid API key. Please check your OpenAI API key." },
        { status: 401 }
      );
    }

    if (error?.status === 429) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again in a moment." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
