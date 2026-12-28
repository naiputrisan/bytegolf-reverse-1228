import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((file) => file.endsWith(".in"));
const text = readFileSync(`${input}/${name}`, "utf8");

let result = "";
if (text) {
  const lines = text.replace(/\n$/, "").split("\n");
  result = lines.map((line) => [...line].reverse().join("")).join("\n") + "\n";
}

writeFileSync(`${output}/${name.slice(0, -3)}.out`, result, "utf8");
