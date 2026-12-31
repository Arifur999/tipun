import { MAX_FILE } from "@/zod/kyc.validation";

/** Enough to read the small print on an NID card */
const LONGEST_SIDE = 2000;

export type PaperProblem = "unreadable" | "tooBig";
export type PaperFile = { file: File } | { problem: PaperProblem };

const toJpeg = (canvas: HTMLCanvasElement) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));

/** Draws a photo again: a few hundred kB instead of many MB, and without the place where it was taken. */
async function redraw(photo: File) {
  const picture = await createImageBitmap(photo);
  const scale = Math.min(1, LONGEST_SIDE / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const pen = canvas.getContext("2d");
  if (!pen) return null;
  pen.fillStyle = "#ffffff";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return toJpeg(canvas);
}

/** Gets a chosen file ready to send. Photos become smaller, a PDF stays as it is. */
export async function readPaper(chosen: File): Promise<PaperFile> {
  if (chosen.type === "application/pdf") return chosen.size <= MAX_FILE ? { file: chosen } : { problem: "tooBig" };
  const photo = await redraw(chosen).catch(() => null);
  if (!photo) return { problem: "unreadable" };
  return photo.size <= MAX_FILE ? { file: new File([photo], "photo.jpg", { type: photo.type }) } : { problem: "tooBig" };
}
