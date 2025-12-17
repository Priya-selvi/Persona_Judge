import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { evaluateAnswer } from "./gemini.js";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ PersonaJudge backend is running");
});

app.post("/evaluate", async (req, res) => {
  try {
    const { question, answer, persona } = req.body;

    if (!question || !answer || !persona) {
      return res.status(400).json({
        error: "question, answer, and persona are required"
      });
    }

    const evaluation = await evaluateAnswer(
      question,
      answer,
      persona
    );

    res.json({ evaluation });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Evaluation failed"
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
