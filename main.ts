import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "My bank account and I have a lot in common: we both get checked constantly and neither of us enjoys what we find.";
const outputDirectory = new URL(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/`,
  import.meta.url,
);
const outputFile = new URL("entry.txt", outputDirectory);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry.txt must contain 1–200 characters after trimming; found ${characterCount}.`,
  );
}
