import express from "express";
import { generateResponse } from "../services/geminiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await generateResponse(prompt);

    res.json({ response });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

export default router;