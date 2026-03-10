import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";

const uploadDir = path.join(process.cwd(), "uploads/documents");

export async function saveFile(file) {
  const fileId = uuid();

  const extension = path.extname(file.originalname);

  const filename = `${fileId}${extension}`;

  const filepath = path.join(uploadDir, filename);

  await fs.promises.writeFile(filepath, file.buffer);

  return {
    filename,
    path: filepath
  };
}