// Single-crystal photos shown under the periodic table on materials.html (UK, 2026-12-02).
// One entry = one photo card. Tapping a card lights its compound up on the table.
//   material: id in data/materials.js        phase: optional second line
//   img, w, h: the file and its pixel size    scale: length of the black bar in the photo
//   crop: optional SVG viewBox [x, y, width, height] into the unchanged source image
//   method:   growth method, shown when set   (left blank until UK confirms each one)
// Photos 1–4 are cut from UK's figure (5 mm bars, UK); FeSe pair from UK's second figure.
window.SITE = window.SITE || {};
window.SITE.crystals = [
  { material: "Fe11Sb", label: "Fe₁.₁Sb", img: "assets/img/crystals/fe11sb.jpg",   w: 460, h: 460, scale: "5 mm", method: "" },
  { material: "RuO2",   label: "RuO₂",    img: "assets/img/crystals/ruo2.jpg",     w: 453, h: 453, scale: "5 mm", method: "" },
  { material: "VO2",    label: "VO₂",     img: "assets/img/crystals/vo2.jpg",      w: 569, h: 584, scale: "5 mm", method: "" },
  // Keep the full panel: removing its label also clipped the upper-right crystal tip.
  { material: "NbSe2",  label: "NbSe₂",   img: "assets/img/crystals/source-panels.png", w: 1254, h: 1248, crop: [662, 650, 582, 584], scale: "5 mm", method: "" },
  { material: "FeSe",   label: "FeSe",    phase: "Hexagonal phase",  img: "assets/img/crystals/fese-hex.jpg", w: 411, h: 411, scale: "5 mm", method: "" },
  { material: "FeSe",   label: "FeSe",    phase: "Tetragonal phase", img: "assets/img/crystals/fese-tet.jpg", w: 411, h: 411, scale: "5 mm", method: "" }
];
