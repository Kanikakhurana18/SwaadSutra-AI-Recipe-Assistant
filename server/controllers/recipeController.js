import ai from "../config/gemini.js";
import fs from "fs";
import {
  createPartFromUri,
  createUserContent,
} from "@google/genai";

const RECIPE_PROMPT = `
You are SwaadSutra, an AI family-recipe preservation agent.

Analyze the cooking video carefully.

Understand spoken audio, Hindi, Hinglish and visible cooking actions.

Rules:
1. Preserve original spoken cooking phrases.
2. Identify only ingredients supported by the video.
3. Never invent exact quantities.
4. Preserve phrases like "thoda sa".
5. Explain colour, texture and consistency changes.
6. Add approximate timestamps for cooking steps.
7. Mention uncertain information in uncertainties.
8. Do not invent cooking actions.
9. If the video is not about cooking, return an empty ingredients and steps array.
10. Return ONLY valid JSON.

Return this structure:

{
  "title": "Recipe name",
  "storyteller": "Name or Unknown",
  "description": "Recipe description",
  "prepTime": "Estimate or Unknown",
  "cookTime": "Estimate or Unknown",
  "servings": "Estimate or Unknown",
  "ingredients": [
    {
      "name": "Ingredient",
      "quantity": "Amount or Unknown",
      "originalPhrase": "Original spoken phrase",
      "confidence": "high, medium or low"
    }
  ],
  "steps": [
    {
      "stepNumber": 1,
      "instruction": "Beginner-friendly instruction",
      "originalPhrase": "Original spoken instruction",
      "visualCue": "Visible cooking change",
      "sensoryCue": "Smell, sound, texture or colour",
      "timestamp": "Approximate timestamp or Unknown"
    }
  ],
  "uncertainties": [],
  "familyNotes": []
}
`;

const parseRecipe = (text) => {
  const cleanedText = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  return JSON.parse(cleanedText);
};

const waitForGeminiFile = async (file) => {
  let fileStatus = file;

  for (let attempt = 0; attempt < 60; attempt++) {
    if (fileStatus.state === "ACTIVE") {
      return fileStatus;
    }

    if (fileStatus.state === "FAILED") {
      throw new Error("Gemini could not process this video.");
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));

    fileStatus = await ai.files.get({
      name: file.name,
    });
  }

  throw new Error("Video processing took too long.");
};

const generateRecipe = async (videoPart) => {
  const result = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: createUserContent([
      videoPart,
      RECIPE_PROMPT,
    ]),
    config: {
      responseMimeType: "application/json",
    },
  });

  if (!result.text) {
    throw new Error("Gemini returned an empty response.");
  }

  return parseRecipe(result.text);
};

// POST /api/recipes/upload
export const uploadAndAnalyzeRecipe = async (req, res) => {
  let geminiFile;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a cooking video.",
      });
    }

    console.log("Uploading video to Gemini...");

    geminiFile = await ai.files.upload({
      file: req.file.path,
      config: {
        mimeType: req.file.mimetype,
      },
    });

    await waitForGeminiFile(geminiFile);

    console.log("Analyzing uploaded cooking video...");

    const recipe = await generateRecipe(
      createPartFromUri(geminiFile.uri, geminiFile.mimeType)
    );

    if (req.body.title?.trim()) {
      recipe.title = req.body.title.trim();
    }

    if (req.body.author?.trim()) {
      recipe.storyteller = req.body.author.trim();
    }

    return res.json({
      success: true,
      message: "Your family recipe has been generated!",
      recipe,
    });

  } catch (error) {
    console.error("Upload analysis error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Recipe analysis failed.",
    });

  } finally {
    if (req.file?.path && fs.existsSync(req.file.path)) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (error) {
        console.error("Local video cleanup failed:", error.message);
      }
    }

    if (geminiFile?.name) {
      try {
        await ai.files.delete({
          name: geminiFile.name,
        });
      } catch (error) {
        console.log("Gemini temporary file cleanup skipped.");
      }
    }
  }
};

// POST /api/recipes/youtube
export const analyzeYouTubeRecipe = async (req, res) => {
  try {
    const { youtubeUrl, title, author } = req.body;

    if (!youtubeUrl) {
      return res.status(400).json({
        success: false,
        message: "Please provide a YouTube video URL.",
      });
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(youtubeUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid YouTube URL.",
      });
    }

    const hostname = parsedUrl.hostname.toLowerCase();

    const isYouTube =
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com") ||
      hostname === "youtu.be" ||
      hostname === "youtube-nocookie.com" ||
      hostname.endsWith(".youtube-nocookie.com");

    if (!isYouTube || parsedUrl.protocol !== "https:") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid HTTPS YouTube URL.",
      });
    }

    console.log("Analyzing YouTube video...");

    // Gemini can process supported public YouTube URLs.
    // This does not download the video to our server.
    const recipe = await generateRecipe({
      fileData: {
        fileUri: youtubeUrl,
        mimeType: "video/mp4",
      },
    });

    if (title?.trim()) {
      recipe.title = title.trim();
    }

    if (author?.trim()) {
      recipe.storyteller = author.trim();
    }

    return res.json({
      success: true,
      message: "YouTube cooking video analyzed successfully!",
      recipe,
    });

  } catch (error) {
    console.error("YouTube analysis error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Could not analyze this YouTube video. Make sure it is publicly accessible and supported.",
    });
  }
};
