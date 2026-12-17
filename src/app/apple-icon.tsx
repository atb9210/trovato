import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function Icona() {
  const png = await readFile("public/icona-192.png", "base64");
  // eslint-disable-next-line @next/next/no-img-element
  return new ImageResponse(<img src={`data:image/png;base64,${png}`} width={180} height={180} alt="" />, size);
}
