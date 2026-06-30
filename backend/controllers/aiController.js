const OpenAI = require("openai");
const Farm = require("../models/Farm");
const Product = require("../models/Product");
const Order = require("../models/Order");

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

async function generateJsonResponse(instructions, input, fallback) {
  if (!client) {
    return { ...fallback, aiEnabled: false };
  }

  const response = await client.responses.create({
    model,
    instructions,
    input: JSON.stringify(input),
    text: {
      format: {
        type: "json_schema",
        name: "agribrain_response",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          properties: fallback.schema,
          required: Object.keys(fallback.schema),
        },
      },
    },
  });

  return { ...JSON.parse(response.output_text), aiEnabled: true };
}

exports.getCropAdvice = async (req, res) => {
  try {
    const fallback = {
      schema: {
        recommendedCrops: { type: "array", items: { type: "string" } },
        risks: { type: "array", items: { type: "string" } },
        fertilizerTips: { type: "array", items: { type: "string" } },
        waterNeeds: { type: "array", items: { type: "string" } },
        budgetPlan: { type: "array", items: { type: "string" } },
      },
      recommendedCrops: ["Seasonal vegetables", "Pulses", "Leafy greens"],
      risks: ["Confirm local weather before planting.", "Monitor pests during early growth."],
      fertilizerTips: ["Test soil before applying fertilizer.", "Prefer organic compost for baseline nutrition."],
      waterNeeds: ["Match irrigation frequency to soil moisture.", "Avoid overwatering during cooler weeks."],
      budgetPlan: ["Reserve funds for seeds, soil inputs, irrigation, and transport.", "Start with a smaller high-confidence crop mix."],
    };

    const advice = await generateJsonResponse(
      "You are an agriculture planning assistant. Return practical, region-aware crop advice for a farmer. Keep every item concise and actionable.",
      req.body,
      fallback
    );

    res.json({ success: true, data: advice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.generateProductDescription = async (req, res) => {
  try {
    const fallback = {
      schema: {
        description: { type: "string" },
        highlights: { type: "array", items: { type: "string" } },
      },
      description: `${req.body.name || "This product"} is farm-sourced and prepared for buyers looking for fresh, dependable produce.`,
      highlights: ["Fresh farm listing", "Clear unit and quantity", "Buyer-ready product details"],
    };

    const result = await generateJsonResponse(
      "You write polished marketplace copy for fresh agricultural products. Avoid unsupported claims. Return a buyer-friendly description and three short highlights.",
      req.body,
      fallback
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.buyerAssistant = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate("farmId", "farmName location")
      .sort({ createdAt: -1 })
      .limit(20);

    const fallback = {
      schema: {
        answer: { type: "string" },
        suggestedProductIds: { type: "array", items: { type: "string" } },
      },
      answer: "I found the current listings. Compare category, price, unit, and farm source before placing your order.",
      suggestedProductIds: products.slice(0, 3).map((product) => String(product._id)),
    };

    const result = await generateJsonResponse(
      "You are a buyer assistant for an agricultural marketplace. Recommend only products present in the provided listings. Keep the answer concise.",
      { question: req.body.question, products },
      fallback
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.dashboardInsights = async (req, res) => {
  try {
    const farms = await Farm.find({ farmerId: req.user.id }).limit(10);
    const products = await Product.find({ farmerId: req.user.id }).limit(10);
    const orders = await Order.find({ buyerId: req.user.id }).limit(10);

    const fallback = {
      schema: {
        insights: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              title: { type: "string" },
              detail: { type: "string" },
              priority: { type: "string" },
            },
            required: ["title", "detail", "priority"],
          },
        },
      },
      insights: [
        { title: "Complete your records", detail: "Add farm and product details so the dashboard can produce stronger recommendations.", priority: "Medium" },
        { title: "Improve listing quality", detail: "Products with clear descriptions and images look more trustworthy to buyers.", priority: "High" },
        { title: "Watch order flow", detail: "Keep order status updated so buyers can follow progress confidently.", priority: "Medium" },
      ],
    };

    const result = await generateJsonResponse(
      "You are an operations analyst for an agri-commerce app. Return three concise dashboard insights based only on the supplied user data.",
      { user: req.user, farms, products, orders },
      fallback
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
