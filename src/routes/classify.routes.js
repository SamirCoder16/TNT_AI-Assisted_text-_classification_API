import express from "express";
import { validateClassifyInput } from "../middlewares/validate.middleware.js";
import { classifyText } from "../controllers/classify.controller.js";

const router = express.Router();

router.post("/classify", validateClassifyInput, classifyText);

export default router;
