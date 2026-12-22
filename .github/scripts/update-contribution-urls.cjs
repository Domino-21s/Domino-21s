const fs = require("node:fs");
const path = require("node:path");

const readmePath = path.resolve(process.cwd(), "README.md");
const readme = fs.readFileSync(readmePath, "utf8");
const revision = process.env.GITHUB_SHA;
if (!revision) {
  throw new Error("GITHUB_SHA is required");
}
const updated = readme.replace(
  /(https:\/\/raw\.githubusercontent\.com\/Domino-21s\/Domino-21s\/)[^/]+(\/profile-3d-contrib\/contributions-(?:dark|light)\.svg)/g,
  `$1${revision}$2`,
);
if (updated === readme) {
  console.log("Contribution image URLs are already current.");
} else {
  fs.writeFileSync(readmePath, updated);
}
