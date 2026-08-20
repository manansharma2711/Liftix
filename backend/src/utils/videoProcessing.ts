import { spawn } from "child_process";
import fs from "fs/promises";
import path from "path";
import { env } from "../config/env";
import { AppError } from "./appError";

export const ensureVideoTempDir = async () => {
  await fs.mkdir(env.VIDEO_TEMP_DIR, { recursive: true });
};

export const removeFileIfExists = async (filePath?: string) => {
  if (!filePath) return;

  try {
    await fs.unlink(filePath);
  } catch {
    // Temporary cleanup should never hide the original request result.
  }
};

export const compressVideoTo720p = async (inputPath: string) => {
  await ensureVideoTempDir();

  const parsedPath = path.parse(inputPath);
  const outputPath = path.join(parsedPath.dir, `${parsedPath.name}-720p.mp4`);

  await new Promise<void>((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", [
      "-y",
      "-i",
      inputPath,
      "-vf",
      "scale='min(1280,iw)':-2",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "28",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      outputPath
    ]);

    let errorOutput = "";

    ffmpeg.stderr.on("data", (chunk) => {
      errorOutput += chunk.toString();
    });

    ffmpeg.on("error", () => {
      reject(new AppError("FFmpeg is not installed or not available in PATH", 500));
    });

    ffmpeg.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      console.error("FFmpeg video processing failed", errorOutput);
      reject(new AppError("Video processing failed. Please try a different video.", 500));
    });
  });

  return outputPath;
};
