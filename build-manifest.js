const fs = require("fs");
const path = require("path");

const CHAR_DIR = path.join(__dirname, "characters");
const OUT_FILE = path.join(CHAR_DIR, "manifest.json");
const ALLOWED_EXT = new Set([".webp", ".png", ".jpg", ".jpeg", ".gif", ".svg"]);

if (!fs.existsSync(CHAR_DIR)) {
  fs.mkdirSync(CHAR_DIR, { recursive: true });
}

const files = fs
  .readdirSync(CHAR_DIR)
  .filter((name) => {
    const ext = path.extname(name).toLowerCase();
    return ALLOWED_EXT.has(ext) && !name.startsWith(".");
  })
  .sort((a, b) => a.localeCompare(b, "ko"));

const characters = files.map((fileName) => {
  const base = path.basename(fileName, path.extname(fileName));
  const cleanName = base.replace(/[_-]+/g, " ").trim() || base;
  const idSlug = base.replace(/[^a-zA-Z0-9가-힣_-]/g, "_");
  return {
    id: `static_${idSlug}`,
    name: cleanName,
    rarity: fileName.toLowerCase().includes("legend") ? "전설" : fileName.toLowerCase().includes("rare") ? "희귀" : "일반",
    url: `./characters/${encodeURIComponent(fileName)}`,
    quote: "오늘도 같이 가볍게 찾아볼까?"
  };
});

fs.writeFileSync(
  OUT_FILE,
  JSON.stringify({ generatedAt: new Date().toISOString(), characters }, null, 2),
  "utf8"
);

console.log(`[build-manifest] characters/manifest.json generated (${characters.length} files)`);
