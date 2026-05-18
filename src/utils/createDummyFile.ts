import fs from "fs";
import path from "path";

export function createDummyFile(
  fileName: string,
  sizeMB: number
): string {
  const filePath = path.resolve(fileName);

  if (fs.existsSync(filePath)) {
    return filePath;
  }

  const fd = fs.openSync(filePath, "w");
  const buffer = Buffer.alloc(1024 * 1024, "A"); // 1 MB

  for (let i = 0; i < sizeMB; i++) {
    fs.writeSync(fd, buffer);
  }

  fs.closeSync(fd);

  return filePath;
}
