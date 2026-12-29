import { getImageKit } from "../../config/imagekit.js";
import { AppError } from "../errors/AppError.js";

export interface StoredImage {
  url: string;
  fileId: string;
}

export const uploadImage = async (
  file: Buffer,
  fileName: string,
  folder: string,
): Promise<StoredImage> => {
  try {
    const result = await getImageKit().upload({ file, fileName, folder });
    return { url: result.url, fileId: result.fileId };
  } catch (error) {
    console.error("ImageKit upload failed", error);
    throw new AppError("Image upload failed", 502);
  }
};

export const deleteImage = async (fileId: string): Promise<void> => {
  await getImageKit().deleteFile(fileId);
};