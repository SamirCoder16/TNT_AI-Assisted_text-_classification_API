import { classifyTextWithAI } from "../services/ai.service.js";

export const classifyText = async (req, res, next) => {
  try {
    const { text } = req.body;
    const classificationResult = await classifyTextWithAI(text);
    res.json({
      success: true,
      data: {
        input: text,
        ...classificationResult,
      },
    });
  } catch (error) {
    // I will handle this error in the error handling middleware (global error handler)
    next(error);
  }
};
