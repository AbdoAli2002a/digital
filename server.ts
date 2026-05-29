import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Increase payload limit for images/audio
const app = express();
app.use(express.json({ limit: "50mb" }));

const initializeGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set.");
  }
  return new GoogleGenAI({ apiKey });
};

const EMOTIONS = [
  "happy",
  "sad",
  "angry",
  "fearful",
  "surprised",
  "neutral",
  "disgusted",
  "calm",
] as const;

type Emotion = typeof EMOTIONS[number];

const parseEmotionResponse = (text: string): Emotion => {
  const lowerText = text.toLowerCase().trim();
  for (const emotion of EMOTIONS) {
    if (lowerText.includes(emotion)) {
      return emotion as Emotion;
    }
  }
  return "neutral"; // fallback
};

async function startServer() {
  const PORT = 3000;

  // --- API Routes ---

  // Analyze Text
  app.post("/api/analyze/text", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const ai = initializeGenAI();
      const prompt = `Analyze the sentiment and emotional state of the following text (which is likely in Arabic). 
Respond with exactly one word from this list that best describes the emotion: 
[happy, sad, angry, fearful, surprised, neutral, disgusted, calm].
If it's mostly positive and enthusiastic, choose happy or calm. 
Text: "${text}"`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const resultText = response.text || "neutral";
      const emotion = parseEmotionResponse(resultText);

      res.json({ emotion, raw: resultText });
    } catch (error) {
      console.error("Text analysis error:", error);
      res.status(500).json({ error: "Failed to analyze text" });
    }
  });

  // Analyze Image (Webcam snapshot)
  app.post("/api/analyze/image", async (req, res) => {
    try {
      const { imageBase64 } = req.body;
      if (!imageBase64) {
        return res.status(400).json({ error: "Image data is required" });
      }

      // Expected format from react-webcam: 'data:image/jpeg;base64,...'
      const base64Data = imageBase64.split(",")[1];

      const ai = initializeGenAI();
      const prompt = `Analyze the facial expression and emotional state of the person in this image.
Respond with exactly one word from this list that best describes their emotion:
[happy, sad, angry, fearful, surprised, neutral, disgusted, calm].
If no person is clearly visible or an emotion cannot be determined, respond with "neutral".`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Data,
            },
          },
        ],
      });

      const resultText = response.text || "neutral";
      const emotion = parseEmotionResponse(resultText);

      res.json({ emotion, raw: resultText });
    } catch (error) {
      console.error("Image analysis error:", error);
      res.status(500).json({ error: "Failed to analyze image" });
    }
  });

  // Analyze Audio (Speech Emotion)
  app.post("/api/analyze/audio", async (req, res) => {
    try {
      const { audioBase64 } = req.body;
      if (!audioBase64) {
        return res.status(400).json({ error: "Audio data is required" });
      }

      // Format could be standard webm or mp4 depending on MediaRecorder
      const parts = audioBase64.split(",");
      const mimeMatch = parts[0].match(/data:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : "audio/webm";
      const base64Data = parts[1];

      const ai = initializeGenAI();
      const prompt = `Analyze the tone, prosody, and words in this audio clip.
What is the primary emotional state being expressed?
Respond with exactly one word from this list that best describes the emotion:
[happy, sad, angry, fearful, surprised, neutral, disgusted, calm].
If it's unclear, respond with "neutral".`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
        ],
      });

      const resultText = response.text || "neutral";
      const emotion = parseEmotionResponse(resultText);

      res.json({ emotion, raw: resultText });
    } catch (error) {
      console.error("Audio analysis error:", error);
      res.status(500).json({ error: "Failed to analyze audio" });
    }
  });

  // Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { history, message, currentEmotion } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const ai = initializeGenAI();
      
      const systemInstruction = `You are an Empathetic Virtual Assistant named 'Aura'.
Your purpose is to demonstrate 'Affective Computing' by adapting your tone and responses to the user's current emotional state.
The system detects the user's current emotion as: ${currentEmotion || 'neutral'}.

Guidelines based on emotion:
- 'sad': Be extremely gentle, supportive, and understanding. Use a softer tone.
- 'angry': Be calming, objective, and de-escalating. Acknowledge frustration without matching it.
- 'happy': Match their enthusiasm and be upbeat and cheerful.
- 'stressed' or 'fearful': Be reassuring, helpful, and clear.
- 'neutral': Be polite, professional, and helpful.

Keep your responses conversational but relatively short (1-3 sentences max).
Crucially, you MUST ALWAYS respond in Arabic.`;

      // Build contents array for Gemini chat
      const contents = history ? history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      })) : [];

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        config: { systemInstruction },
        contents,
      });

      const replyText = response.text || "I'm here for you.";

      res.json({
        reply: replyText,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to get chat response" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
