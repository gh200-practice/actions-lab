const fs = require("node:fs");

const file = (process.env.INPUT_PATH || "").trim();
const message = file.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
try {
  if (!file || !fs.statSync(file).isFile()) throw new Error();
  const size = fs.statSync(file).size;
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `size-bytes=${size}\n`);
  console.log(`::notice::${message} is ${size} bytes`);
} catch {
  console.error(`::error::${message} is missing or not a file`);
  process.exitCode = 1;
}
