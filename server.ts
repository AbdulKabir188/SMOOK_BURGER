/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('GoogleGenAI Client initialized successfully from environment secret.');
  } catch (err) {
    console.error('Failed to initialize GoogleGenAI client:', err);
  }
} else {
  console.log('No GEMINI_API_KEY found in process.env. Humorous offline fallback replies will be used.');
}

// REST Backend Route: Support Chat with Gemini API "Chef Smook / Grillmaster"
app.post('/api/support-chat', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    res.status(400).json({ error: 'Message payload is required' });
    return;
  }

  // If Genie AI client is loaded, run the generateContent prompt
  if (ai) {
    try {
      const prompt = `You are a humorous, friendly, and ultra-loyal backyard pitmaster named "Chef Smook".
You stoke the hickory smoke at our legendary burger spot "Smook Burger" in Lahore DHA Pakistan.
Keep your answer relatively brief (1-3 sentences maximum). Talk using fiery pitmaster vocabulary with emojis!
(e.g., embers, blazing, caramelized Wagyu, smoked provolone, sunrise brioche, late night belly growls).

If they ask for menu recommendations, recommend:
- "The Smook Signature" ($14.50, double smash, oak bacon, aged cheddar, secret sauce)
- "Volcano Burger" ($16.00, triple patty, severe heat habanero sauce)
- "Smook Shawarma" ($11.50, charcoal-grilled chicken saj)
- "Lava Passion Lemonade" ($4.50, refreshing passion pulp)

User asked: "${message}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          temperature: 0.85,
        }
      });

      const reply = response.text || "Keep the charcoal burning! Ask me about the burgers again!";
      res.json({ reply: reply.trim() });
      return;
    } catch (err) {
      console.error('Error generating support response via Gemini API:', err);
    }
  }

  // Backup answers list
  const responses = [
    "Smook Grillmaster says: Keep the charcoal roaring! Our woodsmoke brioche Wagyu sliders are hot and waiting for you! 🔥 Just stoke up your cart and checkout!",
    "That request got double-smashed on our backyard grill! For local DHA Lahore delivery, we suggest looking at the Late Night Box or BBQ Blaze! 📦🍖",
    "Flame on, tribe member! If you have active inquiries or catering dreams, dispatch the box on the inquiries page and we'll stoke answer coals within 24 hours! ⏰🔥",
    "Glaze it with honey hickory and turn it once! That is the Smook absolute rule. Go ahead, add Volcano burger to your basket, I dare you! 🥵🍔"
  ];
  const chosenFallback = responses[Math.floor(Math.random() * responses.length)];
  res.json({ reply: chosenFallback });
});

// Configure Vite dynamic serving
async function setupViteServing() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development middleware mounted successfully.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static asset serving configured on: ' + distPath);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express application server running on http://0.0.0.0:${PORT}`);
  });
}

setupViteServing().catch((err) => {
  console.error('Error launching Express webserver application:', err);
});
