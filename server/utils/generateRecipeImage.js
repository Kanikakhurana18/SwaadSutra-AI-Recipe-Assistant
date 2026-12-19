
import ai from "../config/gemini.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imageDirectory = path.join(__dirname, "../generated");

export const generateRecipeImage = async (recipeTitle) => {
  try {
    if (!recipeTitle) return null;

    const prompt = `
      Create a beautiful, realistic food photography image of ${recipeTitle}.

      Show the actual prepared dish, not its ingredients.
      Traditional Indian homemade presentation.
      Served in an elegant ceramic bowl or plate.
      Warm natural lighting, appetizing textures,
      premium cookbook photography, clean background.
      No text, no watermark, no people.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
    });

    const parts = response.candidates?.[0]?.content?.parts || [];

    const imagePart = parts.find(
      (part) => part.inlineData?.data
    );

    if (!imagePart) {
      throw new Error("No image was generated.");
    }

    fs.mkdirSync(imageDirectory, { recursive: true });

    const filename = `${randomUUID()}.png`;
    const imagePath = path.join(imageDirectory, filename);

    const imageBuffer = Buffer.from(
      imagePart.inlineData.data,
      "base64"
    );

    fs.writeFileSync(imagePath, imageBuffer);

    return `/generated/${filename}`;

  } catch (error) {
    console.error("Recipe image generation failed:", error.message);
    return null;
  }
};
