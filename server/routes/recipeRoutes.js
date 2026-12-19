import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  uploadAndAnalyzeRecipe,
  analyzeYouTubeRecipe,
} from "../controllers/recipeController.js";

const router = express.Router();

router.post(
  "/upload",
  upload.single("video"),
  uploadAndAnalyzeRecipe
);

router.post(
  "/youtube",
  analyzeYouTubeRecipe
);

export default router;
