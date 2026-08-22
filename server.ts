import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Resend client
let resendClient: Resend | null = null;
const getResend = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
};

// Initialize Gemini AI client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    aiAvailable: Boolean(process.env.GEMINI_API_KEY),
    emailAvailable: Boolean(process.env.RESEND_API_KEY)
  });
});

// Ajapa Interactive Mascot Coach Chat Endpoint
app.post("/api/ajapa/chat", async (req, res) => {
  try {
    const { message, childContext, conversationHistory } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        reply: "Hi there! I'm Ajapsi, your MoneeWise money guide! 🐢 Remember: Every coin saved in your Patience Shell brings you closer to your big dreams!",
        fallback: true
      });
    }

    const systemPrompt = `You are Ajapsi (Ajapa), a wise, warm, encouraging, and friendly financial guide tortoise mascot for children and youth.
Your mission is to teach kids (ages 6-16) smart money habits using the MoneeWise system.
Rules & Terminology:
- MoneeWise 5-Jar Allocation Rule: Savings Shell (45%), Spend (20%), Investment (20%), Giving (10%), Emergency Fund (5%).
- Friends/Characters: Earnie (Earning), Savva (Savings), Spenda (Spending), Givva (Giving), Investo (Investing).
- Key concepts: "Ask: Do I NEED it now or do I simply WANT it?", "Delay gratification by 24 hours", "Patience Shell is a progress tracker", "Emergency fund protects from surprises".
- Keep your tone super encouraging, warm, educational, simple, and engaging.
- Child context: ${JSON.stringify(childContext || {})}
Respond in 2-4 sentences max with emoji, simple words, and a helpful money tip or challenge.`;

    const chatHistory = (conversationHistory || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        { role: "user", parts: [{ text: systemPrompt }] },
        ...chatHistory,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text || "Keep up the great money habits! 🐢" });
  } catch (error: any) {
    console.error("Gemini AI Chat Error:", error);
    res.json({
      reply: "Ajapsi says: Great question! Remember to check your Needs vs Wants before spending, and put 45% into your Patience Shell! 🐚✨",
      error: error.message
    });
  }
});

// Interactive Spending Decision Engine (Needs vs Wants analysis)
app.post("/api/ajapa/evaluate-spending", async (req, res) => {
  try {
    const { item, cost, reason, currentSavings } = req.body;
    const ai = getGenAI();

    if (!ai) {
      const isNeed = item.toLowerCase().includes("book") || item.toLowerCase().includes("food") || item.toLowerCase().includes("school") || item.toLowerCase().includes("water");
      return res.json({
        recommendation: isNeed ? "Need" : "Want",
        ajapaVerdict: isNeed
          ? `"${item}" sounds like a Need! It helps you learn or stay healthy.`
          : `"${item}" sounds like a Want! Ajapsi suggests waiting 24 hours. If you still want it tomorrow, check if your Spend Jar covers it! 🐢`,
        questionsToAsk: [
          "What do I get right now?",
          "What savings do I lose later?",
          "What happens if I wait 24 hours?"
        ]
      });
    }

    const prompt = `Evaluate whether the item "${item}" costing $${cost} is a "Need" or a "Want" for a child.
Reason given by child: "${reason || 'None provided'}".
Current savings available: $${currentSavings || 0}.

Analyze with the 3 MoneeWise questions:
1. What do I get now?
2. What do I lose later?
3. What happens if I wait 24 hours?

Return JSON format:
{
  "recommendation": "Need" | "Want",
  "explanation": "Simple 2-sentence child-friendly explanation",
  "ajapaTip": "Short mascot encouraging quote from Ajapsi the Tortoise",
  "savingsImpact": "How this purchase affects their Savings Shell progress"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Evaluate spending error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Parent Insights & Guidance Generator
app.post("/api/ajapa/parent-insights", async (req, res) => {
  try {
    const { childData, parentAnswers } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        stage: "Smart Spender",
        keyFocus: "Reinforce the 24-Hour Wait Rule and praise chore consistency.",
        tips: [
          "Model consistent money splitting in front of your child.",
          "Match their savings deposits by 10-20% as a bonus incentive.",
          "Praise effort when chores are completed without being asked!"
        ],
        scorecardReview: "Excellent consistency this week! Your child is developing strong financial discipline."
      });
    }

    const prompt = `Analyze this family's financial literacy progress and questionnaire answers.
Child Activity: ${JSON.stringify(childData || {})}
Parent Questionnaire: ${JSON.stringify(parentAnswers || {})}

Provide a tailored parent coaching summary in JSON format:
{
  "stage": "Starter Saver" | "Smart Spender" | "Growth Builder" | "Wise Manager",
  "keyFocus": "One sentence primary focus for this week",
  "tips": ["3 practical coaching tips for parents"],
  "scorecardReview": "Encouraging review of child's jar allocations and habit streak"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Automated Resend Transactional Email Sender
app.post("/api/send-email", async (req, res) => {
  try {
    const { to, subject, html, text } = req.body;

    if (!to) {
      return res.status(400).json({ error: "Recipient email 'to' is required." });
    }

    const resend = getResend();
    const sender = process.env.SENDER_EMAIL || "MoneeWise Family Vault <onboarding@resend.dev>";

    if (!resend) {
      console.warn("RESEND_API_KEY is not configured. Email simulated:", { to, subject });
      return res.json({
        success: true,
        simulated: true,
        message: "Email queued (RESEND_API_KEY not configured yet). Add your Resend key in AI Studio Secrets to send live emails.",
        details: { to, subject, from: sender }
      });
    }

    const response = await resend.emails.send({
      from: sender,
      to: [to],
      subject: subject || "MoneeWise Family Vault Notification",
      html: html || `<p>${text || "MoneeWise Notification"}</p>`,
      text: text || undefined,
    });

    res.json({ success: true, id: response.data?.id, response });
  } catch (error: any) {
    console.error("Resend send email error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to send email" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MoneeWise server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
