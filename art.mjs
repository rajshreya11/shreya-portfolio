import { writeFileSync } from "node:fs";
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const logo =
  '<path fill="none" stroke="currentColor" stroke-width="5" d="M26 6H10L5 11V15L10 19H20L24 23V28L19 33H3M30 35V6H46L51 11V16L46 21H31M40 21L52 34"/>';
writeFileSync(
  "public/sr.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 40" color="#eeeaff">' +
    logo +
    "</svg>",
);
const colors = ["#c8bdff", "#90dfff", "#ad7aff", "#a7adff"];
let layers = "";
for (let i = 3; i >= 0; i--) {
  let c = colors[i];
  let face = `<defs><linearGradient id="f${i}" x2="1" y2=".8">${["#fafaff", "#595692", "#222344", "#383364", "#10132d", c].map((v, j) => '<stop offset="' + [0, 0.09, 0.38, 0.57, 0.86, 1][j] + '" stop-color="' + v + '"/>').join("")}</linearGradient><radialGradient id="g${i}"><stop stop-color="white"/><stop offset=".21" stop-color="${c}"/><stop offset=".52" stop-color="#8151ff" stop-opacity=".49"/><stop offset="1" stop-color="#5942ff" stop-opacity="0"/></radialGradient></defs>
<rect x="3" y="3" width="594" height="594" rx="42" fill="url(#f${i})" fill-opacity=".81" stroke="white" stroke-width="5"/>
<circle cx="300" cy="300" r="300" fill="url(#g${i})"/>
${repeat(
  4,
  (k) => `<g transform="rotate(${90 * k} 300 300)" stroke="${c}" fill="none">
<path d="M16 295V55Q16 16 55 16H295" stroke-width="3"/>
<path d="M30 295V60Q30 30 60 30H295M41 295V74Q41 41 74 41H295"/>
${repeat(16, (j) => `<path opacity=".55" stroke-width="${j % 4 ? 1 : 3}" d="M${222 + j * 10} 218v-${18 + (j % 5) * 10}l${(j - 8) * 17} -${Math.abs(j - 8) * 10}V${55 + (j % 4) * 9}"/><circle cx="${86 + j * 27}" cy="${55 + (j % 4) * 9}" r="3" fill="${j % 3 ? c : "white"}"/>`)}
${repeat(38, (j) => `<path d="M${110 + j * 10} 21v7" stroke-width="4"/>`)}
<circle cx="68" cy="68" r="13" fill="#131326" stroke-width="3"/><circle cx="68" cy="68" r="6" fill="white"/>
<path stroke="white" stroke-width="6" d="M55 9h98M440 9h35"/>
${repeat(14, (j) => `<path stroke-width="6" stroke="white" d="M${235 + j * 10} 195v20"/>`)}
</g>`,
)}
${repeat(5, (j) => `<rect x="${194 + j * 8}" y="${194 + j * 8}" width="${212 - j * 16}" height="${212 - j * 16}" rx="12" stroke="${j % 2 ? c : "white"}" stroke-width="${j == 2 ? 6 : 2}" fill="${j === 4 ? "#282050" : "none"}"/>`)}
<g transform="translate(244 260) scale(2)" color="white">${logo}</g>`;
  writeFileSync(
    "public/face" + i + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 600 600">' +
      face +
      "</svg>",
  );
  layers += `<g transform="translate(300 ${155 + i * 98}) scale(.59 .275) rotate(42) translate(-300 -300)">${repeat(6, (j) => `<rect transform="translate(${(6 - j) * 7} ${(6 - j) * 8})" width="600" height="600" rx="45" fill="${j === 2 ? c : "#272444"}" stroke="${c}" stroke-width="3"/>`)}${face}</g>`;
}
writeFileSync(
  "public/core.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -55 720 720">' +
    layers +
    "</svg>",
);
