// js/vendor/three-lite.js を作り直す。 使い方: node tools/mk_three.cjs
// three と esbuild は、となりの crane-game の node_modules を借りる（ゆめやま本体は依存ゼロのまま）。
const fs = require("fs"), path = require("path");
const lend = path.join(__dirname, "../../crane-game");
const esbuild = require(path.join(lend, "node_modules/esbuild"));
esbuild.buildSync({
  stdin: { contents: fs.readFileSync(path.join(__dirname, "three-entry.js"), "utf8"), resolveDir: lend },
  bundle: true, minify: true, format: "esm", target: "safari15", legalComments: "inline",
  outfile: path.join(__dirname, "../js/vendor/three-lite.js"),
});
