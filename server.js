const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ""
);

app.get("/", (req, res) => {
  res.send("ULTRON AI is online!");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini API key is not configured"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(
      "You are ULTRON, a helpful personal AI assistant. " +
      "Reply naturally in the same language as the user. " +
      message
    );

    const reply = result.response.text();

    res.json({ reply });

  } catch (error) {
    console.error("ULTRON error:", error.message);

    res.status(500).json({
      error: "ULTRON could not process your request"
    });
  }
});

app.listen(PORT, () => {
  console.log(`ULTRON AI running on port ${PORT}`);
});
