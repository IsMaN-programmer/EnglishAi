import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "db.json");

// Initialize DB
function getDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ devices: {}, payments: {} }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

const app = express();
const port = Number(process.env.API_PORT || 8787);
const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
 
app.use(cors());
app.use(express.json({ limit: "1mb" }));
 
app.get("/api/health", (_request, response) => {
  response.json({ ok: true, geminiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});
 
app.post("/api/gemini-feedback", async (request, response) => {
  const { category, phrase, transcript, deviceId } = request.body;

  // Track device limits
  if (deviceId) {
    const db = getDB();
    if (!db.devices[deviceId]) {
      db.devices[deviceId] = { uses: 0, subscribed: false };
    }
    const deviceData = db.devices[deviceId];

    if (!deviceData.subscribed && deviceData.uses >= 5) {
      response.status(403).json({
        error: "limit_reached",
        score: 0,
        comment: "Лимит бесплатных тренировок исчерпан. Оформите подписку."
      });
      return;
    }

    deviceData.uses += 1;
    saveDB(db);
  }

  const apiKey = process.env.GEMINI_API_KEY;
 
  if (!apiKey) {
    response.status(200).json({
      score: 8,
      comment:
        "Демо-режим: добавьте GEMINI_API_KEY в .env, чтобы получать реальные комментарии Gemini AI.",
    });
    return;
  }
 
  const prompt = [
    "Ты ИИ-тренер по фонетике английского языка.",
    "Оцени произношение по шкале 0-10 и дай короткий комментарий на русском.",
    `Категория: ${category || "слова"}.`,
    `Фраза для повторения: ${phrase || "think"}.`,
    `Текст/заметка пользователя: ${transcript || "аудио не приложено, дай учебную рекомендацию"}.`,
    'Верни JSON строго в формате: {"score":8,"comment":"..."}.',
  ].join("\n");
 
  try {
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35, responseMimeType: "application/json" },
        }),
      }
    );
 
    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      response.status(502).json({ score: 0, comment: `Gemini API error: ${errorText}` });
      return;
    }
 
    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(text);
 
    response.json({
      score: Math.max(0, Math.min(10, Number(parsed.score || 0))),
      comment: String(parsed.comment || "Gemini вернул пустой комментарий."),
    });
  } catch (error) {
    response.status(500).json({
      score: 0,
      comment: `Не удалось получить ответ ИИ: ${error instanceof Error ? error.message : "unknown error"}`,
    });
  }
});

// Check limits for UI
app.get("/api/ai-limit", (req, res) => {
  const deviceId = req.query.deviceId;
  if (!deviceId) return res.status(400).json({ error: "No deviceId" });

  const db = getDB();
  const deviceData = db.devices[deviceId] || { uses: 0, subscribed: false };
  res.json({
    subscribed: deviceData.subscribed,
    uses: deviceData.uses,
    remaining: Math.max(0, 5 - deviceData.uses),
    max: 5
  });
});

// Payment Endpoint — real YooKassa or error if not configured
app.post("/api/create-payment", async (req, res) => {
  const { deviceId, planId, amount, email } = req.body;
  if (!deviceId) return res.status(400).json({ error: "No deviceId provided" });
  if (!email) return res.status(400).json({ error: "Необходимо войти в аккаунт для оплаты" });

  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secretKey = process.env.YOOKASSA_SECRET_KEY;

  if (!shopId || !secretKey) {
    return res.status(503).json({
      error: "Платежная система не настроена. Добавьте YOOKASSA_SHOP_ID и YOOKASSA_SECRET_KEY в .env"
    });
  }

  // Generate idempotency key
  const idempotencyKey = `${deviceId}-${planId}-${Date.now()}`;
  const returnUrl = `${req.headers.origin || req.headers.referer || "http://localhost:5173"}/subscription-success`;

  try {
    const paymentRes = await fetch("https://api.yookassa.ru/v3/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotence-Key": idempotencyKey,
        "Authorization": "Basic " + Buffer.from(`${shopId}:${secretKey}`).toString("base64")
      },
      body: JSON.stringify({
        amount: { value: String(amount) + ".00", currency: "RUB" },
        capture: true,
        confirmation: { type: "redirect", return_url: returnUrl },
        description: `Подписка ИИ-тренажер (${planId})`,
        metadata: { deviceId, email, planId }
      })
    });

    const paymentData = await paymentRes.json();

    if (!paymentRes.ok) {
      console.error("YooKassa error:", paymentData);
      return res.status(502).json({ error: paymentData.description || "Ошибка ЮKassa" });
    }

    // Save pending payment
    const db = getDB();
    if (!db.payments) db.payments = {};
    db.payments[paymentData.id] = {
      deviceId, email, planId, amount,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    saveDB(db);

    res.json({ url: paymentData.confirmation.confirmation_url });
  } catch (err) {
    console.error("Payment creation failed:", err);
    res.status(500).json({ error: "Не удалось создать платёж: " + (err.message || "unknown error") });
  }
});

// YooKassa Webhook — called when payment succeeds
app.post("/api/payment-webhook", (req, res) => {
  const { event, object } = req.body;

  if (event === "payment.succeeded" && object) {
    const { metadata } = object;
    if (metadata && metadata.deviceId) {
      const db = getDB();
      if (!db.devices[metadata.deviceId]) {
        db.devices[metadata.deviceId] = { uses: 0, subscribed: false };
      }
      db.devices[metadata.deviceId].subscribed = true;

      // Update payment record
      if (db.payments && db.payments[object.id]) {
        db.payments[object.id].status = "succeeded";
      }
      saveDB(db);
      console.log(`✅ Subscription activated for device ${metadata.deviceId} (${metadata.email})`);
    }
  }

  res.status(200).send("OK");
});
 
if (process.env.NODE_ENV !== "production") {
  app.listen(port, () => {
    console.log(`Gemini proxy API running on http://localhost:${port}`);
  });
}
 
export default app;
