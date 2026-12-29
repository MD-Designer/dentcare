import multer from "multer";
import { AppError } from "../errors/AppError.js";

export const imageExtensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export const uploadImageFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (__req, file, cb) => {
    if (file.mimetype in imageExtensions) {
      cb(null, true);
    } else {
      cb(new AppError("Only JPG, PNG or WebP images are allowed", 400));
    }
  },
});
