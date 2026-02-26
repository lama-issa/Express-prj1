import express, { Request, Response } from "express";
import resizeImage from "../utilities/resizeImage";
import path from "path";

const router = express.Router();

router.get("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const filename: string = req.query.filename as string;
    const width: number = parseInt(req.query.width as string);
    const height: number = parseInt(req.query.height as string);

    if (!filename) {
      res.status(400).send("Missing filename");
      return;
    }

    if (
      !width ||
      !height ||
      width <= 0 ||
      height <= 0 ||
      isNaN(width) ||
      isNaN(height)
    ) {
      res.status(400).send("Invalid width or height");
      return;
    }

    const outputPath: string = await resizeImage(filename, width, height);

    res.sendFile(path.resolve(outputPath));
  } catch (err) {
    console.error("Error reading file:", err);
    res.status(404).send("Image processing failed");
  }
});

export default router;
