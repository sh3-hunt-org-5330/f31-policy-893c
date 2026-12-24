require("fs").mkdirSync("out", { recursive: true });
require("fs").copyFileSync("src/report.js", "out/report.js");
console.log("built");
