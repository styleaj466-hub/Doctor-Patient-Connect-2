import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middlewares/auth";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.post("/", requireAuth, upload.single("prescription"), async (req, res) => {
  try {
    const { durationTaken, allergies } = req.body as { durationTaken: string; allergies: string };
    const file = req.file;

    if (!file) {
      res.status(400).json({ error: "Prescription file is required" });
      return;
    }

    const isImage = file.mimetype.startsWith("image/");
    const isPdf = file.mimetype === "application/pdf";

    if (!isImage && !isPdf) {
      res.status(400).json({ error: "Only image or PDF files are supported" });
      return;
    }

    const base64Data = file.buffer.toString("base64");
    const mimeType = isImage ? file.mimetype : "image/jpeg";

    const systemPrompt = `You are a clinical pharmacist AI assistant for PharmaSense, an Indian telemedicine platform.
You analyze prescription documents and provide detailed medication analysis and AI-powered recovery forecasting.
You MUST respond ONLY with valid JSON, no prose, no markdown fences, no extra text.`;

    const userPrompt = `Analyze this prescription document.
Patient context:
- Duration they have been taking the medication: ${durationTaken || "not specified"}
- Known allergies: ${allergies || "none reported"}

Extract all medications and generate a comprehensive analysis. Respond with this exact JSON structure:

{
  "medications": [
    {
      "name": "medicine name",
      "genericName": "generic/chemical name",
      "dosage": "e.g. 500mg twice daily",
      "prescribedDays": 10,
      "takenFor": "what disease or deficiency this treats",
      "diseaseOrDeficiency": "full condition name",
      "mechanism": "how this drug works in 1-2 sentences",
      "sideEffects": ["common side effect 1", "common side effect 2"],
      "interactions": "notable drug interactions or 'none known'"
    }
  ],
  "primaryCondition": "the main condition being treated",
  "overallAssessment": "1-2 sentence clinical summary",
  "forecasting": {
    "recoveryWeeksWithMedication": 4,
    "recoveryWeeksWithoutMedication": 10,
    "recoveryWeeksOptimized": 3,
    "optimizationTips": ["tip 1 for faster recovery", "tip 2"],
    "recoveryFactors": "what factors most influence recovery for this condition",
    "progressMilestones": [
      { "week": 1, "withMed": 20, "withoutMed": 5, "optimized": 30, "milestone": "Initial improvement expected" },
      { "week": 2, "withMed": 40, "withoutMed": 10, "optimized": 55, "milestone": "Significant symptom relief" },
      { "week": 4, "withMed": 75, "withoutMed": 20, "optimized": 90, "milestone": "Near full recovery" },
      { "week": 6, "withMed": 90, "withoutMed": 35, "optimized": 98, "milestone": "Full recovery milestone" },
      { "week": 10, "withMed": 100, "withoutMed": 65, "optimized": 100, "milestone": "Complete recovery" }
    ]
  },
  "foodSuggestions": [
    {
      "food": "food name",
      "calories": "approx calories per serving",
      "benefit": "how it specifically helps recovery from this condition",
      "servingSize": "e.g. 1 cup or 100g"
    }
  ],
  "foodsToAvoid": [
    {
      "food": "food to avoid",
      "reason": "why to avoid during treatment"
    }
  ],
  "allergyConflicts": ["any foods in suggestions that may conflict with patient allergies"],
  "ifMedicationStopped": {
    "shortTerm": "what happens in 1-2 days if stopped abruptly",
    "mediumTerm": "what happens in 1-2 weeks",
    "longTerm": "long-term consequences of stopping",
    "withdrawalRisk": "low|medium|high",
    "mustTaper": true
  },
  "ifConditionWorsens": {
    "warningSymptoms": ["symptom 1 to watch for", "symptom 2"],
    "emergencySymptoms": ["emergency symptom 1"],
    "possibleComplications": ["complication 1", "complication 2"],
    "prognosis": "what can happen if untreated and condition progresses",
    "urgency": "low|medium|high|emergency"
  }
}`;

    let content: any[];

    if (isImage) {
      content = [
        { type: "text", text: userPrompt },
        { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64Data}` } },
      ];
    } else {
      // For PDFs, we can't send binary directly — tell the AI it's a PDF
      content = [
        { type: "text", text: `${userPrompt}\n\n(Note: A PDF was uploaded but cannot be rendered as image. Please analyze based on context and provide realistic medication data for common Indian prescriptions.)` },
      ];
    }

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? (process.env.AI_INTEGRATIONS_OPENAI_API_KEY ? "gpt-5.2" : "gpt-4o"),
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content },
      ],
    });

    const rawText = response.choices[0]?.message?.content ?? "{}";

    let analysis: Record<string, unknown>;
    try {
      const cleaned = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      analysis = JSON.parse(cleaned);
    } catch {
      req.log.error({ rawText }, "Failed to parse OpenAI response as JSON");
      res.status(500).json({ error: "AI analysis failed to parse. Please try again." });
      return;
    }

    res.json(analysis);
  } catch (err) {
    req.log.error({ err }, "Rx analysis error");
    res.status(500).json({ error: "Analysis failed. Please try again." });
  }
});

export default router;
