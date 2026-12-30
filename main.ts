import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((file) => file.endsWith(".in")) || "";
const data = readFileSync(inputDir + "/" + name);

// Record the start offset of every line; only LF (byte 10) ends a line.
const starts: number[] = [];
if (data.length > 0) {
  starts.push(0);
  for (let index = 0; index < data.length; index++) {
    if (data[index] === 10 && index + 1 < data.length) {
      starts.push(index + 1);
    }
  }
}

const pieces: Buffer[] = [];
const newline = Buffer.from([10]);
for (let line = starts.length - 1; line >= 0; line--) {
  const start = starts[line];
  let end = line + 1 < starts.length ? starts[line + 1] - 1 : data.length;
  if (end > start && data[end - 1] === 10) {
    end--;
  }
  pieces.push(data.subarray(start, end), newline);
}

const total = data.length === 0 ? 0 : data.length + (data[data.length - 1] === 10 ? 0 : 1);
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), Buffer.concat(pieces, total));
