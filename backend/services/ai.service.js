const axios = require("axios");

const groqPost = async (prompt) => {
  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 500,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );
  return JSON.parse(response.data.choices[0].message.content);
};

// ── 1. Food Item Description ──────────────────────────────────────────────────
exports.generateDishDescription = async ({ name, category, spiceLevel, price }) => {
  const prompt = `
You are a professional food classification assistant.
Generate ONLY valid JSON. No markdown. No explanation text.

IMPORTANT RULES:
- Tags must be accurate restaurant-style tags
- Do NOT misclassify dishes
- Allergens must be realistic
- Serves must be realistic (1 or 2)
- bestFor must be meal timings only

Dish Name: ${name}
Category: ${category}
Spice Level: ${spiceLevel}
Base Price: ${price}

Return JSON in this EXACT format:
{
  "description": "string",
  "tags": ["string"],
  "allergens": ["string"],
  "serves": "string",
  "bestFor": ["string"]
}
`;
  return await groqPost(prompt);
};

// ── 2. Restaurant Review Sentiment Analysis ───────────────────────────────────
exports.analyzeRestaurantReviews = async (reviews) => {
  const reviewText = reviews.map((r) => `"${r.Comment}"`).join(", ");

  const prompt = `
You are a restaurant review analyst.
Generate ONLY valid JSON. No markdown. No explanation text.

Analyze these customer reviews: [${reviewText}]

Return JSON in this EXACT format:
{
  "sentiment": "Positive" | "Negative" | "Mixed",
  "summaryBullets": ["string", "string", "string"],
  "topMentions": ["string", "string", "string"]
}

Rules:
- sentiment must be exactly one of: Positive, Negative, Mixed
- summaryBullets: 3 short bullet points summarizing the reviews
- topMentions: top 3 most mentioned keywords (food, service, ambiance, etc.)
`;
  return await groqPost(prompt);
};