/* Draws the finished kebab with its name and price into a PNG and hands it to the visitor. */
import { kebabSvg } from "../../drawing/kebab.js";
import { describeBuild, nameBuild, priceOf } from "../../lib/build.js";
import { formatPrice } from "../../lib/money.js";

const SIZE = 1200;

/** Breaks a text into lines that fit. */
function wrapText(pen, text, width) {
  return text.split(" ").reduce(
    (lines, word) => {
      const longer = `${lines[lines.length - 1]} ${word}`.trim();
      if (pen.measureText(longer).width <= width) lines[lines.length - 1] = longer;
      else lines.push(word);
      return lines;
    },
    [""],
  );
}

export async function savePicture(build) {
  const image = new Image();
  image.width = SIZE;
  image.height = SIZE;
  const svg = kebabSvg(build).replace("<svg ", `<svg width="${SIZE}" height="${SIZE}" `);
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await image.decode();
  await document.fonts.load("700 60px Kanit");

  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const pen = canvas.getContext("2d");
  pen.fillStyle = "#cfe3a6";
  pen.fillRect(0, 0, SIZE, SIZE);
  pen.drawImage(image, 150, 10, 900, 900);
  pen.fillStyle = "#fbf7f3";
  pen.fillRect(0, 930, SIZE, 270);
  pen.fillStyle = "#8c1d4f";
  pen.font = "700 60px Kanit, sans-serif";
  pen.textAlign = "right";
  pen.fillText(formatPrice(priceOf(build)), SIZE - 64, 1016);
  pen.textAlign = "left";
  pen.fillStyle = "#23131d";
  pen.font = "700 54px Kanit, sans-serif";
  pen.fillText(nameBuild(build), 64, 1014);
  pen.fillStyle = "#5c4a55";
  pen.font = "400 32px Kanit, sans-serif";
  wrapText(pen, describeBuild(build), SIZE - 128)
    .slice(0, 2)
    .forEach((line, i) => pen.fillText(line, 64, 1070 + i * 42));
  pen.fillText("kebab.dawidolko.pl", 64, 1170);

  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "my-kebab.png";
  link.click();
}
