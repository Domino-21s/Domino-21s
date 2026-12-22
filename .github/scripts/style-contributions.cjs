const fs = require("node:fs");
const path = require("node:path");

const directory = path.resolve(process.cwd(), "profile-3d-contrib");
for (const theme of ["dark", "light"]) {
  const file = path.join(directory, `contributions-${theme}.svg`);
  const svg = fs.readFileSync(file, "utf8");
  const startMarker = '<g transform="translate(40, 520)">';
  const start = svg.indexOf(startMarker);
  const summaryStart = svg.indexOf("<g>", start + startMarker.length);
  if (start === -1 || summaryStart === -1) {
    throw new Error(`Unable to locate language panel in ${file}`);
  }
  const label = [
    '<g transform="translate(70, 550)">',
    '<rect x="0" y="0" width="10" height="10" rx="2" class="fill-strong"/>',
    '<text x="26" y="12" class="fill-weak" font-size="18" letter-spacing="4">BUILDING IN PUBLIC</text>',
    '<text x="0" y="92" class="fill-fg" font-size="38">Small steps.</text>',
    '<text x="0" y="144" class="fill-fg" font-size="38">Real progress.</text>',
    '<path d="M0 186H260" class="stroke-weak" stroke-opacity="0.35"/>',
    "</g>",
  ].join("");
  const styled = `${svg.slice(0, start)}${label}${svg.slice(summaryStart)}`;
  const withoutMetrics = styled.replace(
    /<g transform="translate\(608, 802\), scale\(2\)">[\s\S]*?(?=<text style="font-size: 16px;")/,
    "",
  );
  if (withoutMetrics === styled) {
    throw new Error(`Unable to locate star and fork metrics in ${file}`);
  }
  fs.writeFileSync(file, withoutMetrics);
}
