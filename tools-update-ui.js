const fs = require("fs");
let h = fs.readFileSync("app.html", "utf8");
const must = (a, b) => { if (!h.includes(a)) throw new Error("missing: " + a.slice(0, 60)); h = h.split(a).join(b); };
const banner = (img, title) => '<div class="banner" style="background-image:url(photos/' + img + ')"><h2>' + title + "</h2></div>";

must('<section id="sec-it" role="tabpanel" aria-labelledby="tab-it" hidden>\n    <h2>יומן</h2>', '<section id="sec-it" role="tabpanel" aria-labelledby="tab-it" hidden>\n    ' + banner("ushuaia.jpg", "יומן"));
must("<h2>מה לראות בכל עיר</h2>", banner("iguazu.jpg", "מה לראות בכל עיר"));
must('<div class="banner" style="background-image:url(photos/golden-gate.jpg)"><h2>טיסות</h2></div>', banner("nyc.jpg", "טיסות"));
must("<h2>סכנות (חורים פתוחים)</h2>", banner("perito-moreno.jpg", "סכנות (חורים פתוחים)"));
must("<h2>ציוד ונעליים</h2>", banner("paine-grande.webp", "ציוד ונעליים"));
must("<h2>הגדרות וייצוא</h2>", banner("bariloche.jpg", "הגדרות וייצוא"));

const tabCss = [
  '  nav[role="tablist"] button { min-width:120px; min-height:64px; color:#fff; font-weight:700; text-shadow:0 1px 3px rgba(0,0,0,.7); border:none; background-size:cover; background-position:center; background-color:#333; }',
  '  nav[role="tablist"] button[aria-selected="true"] { outline:3px solid var(--hl); outline-offset:-3px; }',
  '  .cityphoto {'
];
const shade = "linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.6)), url(photos/";
const tabs = [["mp", "paine-grande.webp"], ["at", "iguazu.jpg"], ["fl", "nyc.jpg"], ["it", "ushuaia.jpg"], ["hz", "perito-moreno.jpg"], ["gr", "chalten.jpg"], ["st", "bariloche.jpg"]];
const tabLines = tabs.map(([k, f]) => '  button[data-tab="' + k + '"] { background-image: ' + shade + f + "); }").join("\n");
must("  .cityphoto {", tabCss.join("\n") + "\n" + tabLines + "\n  .cityphoto {");

must("    check: '<path d=\"M4 12l5 5L20 6\"/>'", "    check: '<path d=\"M4 12l5 5L20 6\"/>',\n" +
  "    boot: '<path d=\"M6 3h6v9l6 3v4H6z\"/>',\n" +
  "    bag: '<rect x=\"5\" y=\"8\" width=\"14\" height=\"13\" rx=\"2\"/><path d=\"M9 8V5h6v3\"/>',\n" +
  "    sock: '<path d=\"M8 3h7v10l3 3v3h-10z\"/>',\n" +
  "    stove: '<rect x=\"3\" y=\"12\" width=\"18\" height=\"6\" rx=\"1\"/><circle cx=\"8\" cy=\"15\" r=\"1.5\"/><circle cx=\"16\" cy=\"15\" r=\"1.5\"/>',\n" +
  "    rain: '<path d=\"M7 16a5 5 0 0 1 1-10 6 6 0 0 1 11 2 4 4 0 0 1-1 8z\"/><path d=\"M8 19l-1 2M12 19l-1 2M16 19l-1 2\"/>',\n" +
  "    power: '<rect x=\"6\" y=\"6\" width=\"12\" height=\"14\" rx=\"2\"/><path d=\"M11 3v3M13 3v3M10 12h4\"/>',\n" +
  "    doc: '<path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4\"/>'");

must("return `<div class=\"card row\"><strong style=\"min-width:9em\">${label}</strong><span style=\"flex:1\">${esc(it.text)}</span>",
  "return `<div class=\"card row\"><strong style=\"min-width:9em\">${label}</strong>${ic(iconFor(it.text), 20)}<span style=\"flex:1\">${esc(it.text)}</span>");
must("  function renderItinerary() {",
  "  function iconFor(t) { return /טיסה/.test(t) ? \"plane\" : /טרק|פיינה|W/.test(t) ? \"trek\" : /אוטובוס/.test(t) ? \"bus\" : /פלוריאנופוליס|וילה/.test(t) ? \"beach\" : \"pin\"; }\n" +
  "  const GEAR_ICON = [\"boot\", \"boot\", \"bag\", \"sock\", \"bag\", \"stove\", \"bag\", \"rain\", \"power\", \"doc\"];\n" +
  "  function renderItinerary() {");
must("${st.gearDone[i] ? \"checked\" : \"\"}> ${esc(g)}</label>",
  "${st.gearDone[i] ? \"checked\" : \"\"}> ${ic(GEAR_ICON[i] || \"bag\", 22)} ${esc(g)}</label>");

fs.writeFileSync("app.html", h, "utf8");
const out = h.replace("/*__TRIP_DATA__*/", () => fs.readFileSync("trip-data.js", "utf8"));
fs.writeFileSync("index.html", out, "utf8");
out.split("<script>").slice(1).forEach((x, i) => { new Function(x.split("</script>")[0]); console.log("script", i, "OK"); });
