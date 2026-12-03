// Single-crystal photos shown under the periodic table on materials.html (UK, 2026-12-02).
// One entry = one photo card. Tapping a card lights its compound up on the table.
//   material: id in data/materials.js        phase: optional second line
//   img, w, h: the file and its pixel size    scale: length of the black bar in the photo
//   crop: optional SVG viewBox [x, y, width, height] into the unchanged source image
//   method: growth method                     note: optional extra line under the method
//   paper: optional { doi, label } — the paper these crystals are in, linked from the card
// Photos 1–4 are cut from UK's figure (5 mm bars, UK); FeSe pair from UK's second figure.
// Fe₁.₁Sb and RuO₂ are centred on the crystals (UK, 2026-12-03). Each sits right under its label,
// so the crop keeps the label, as VO₂ and NbSe₂ do; that also keeps the scale bar in the frame.
// Growth methods: VO₂ and NbSe₂ from the abstracts of the linked papers; FeSe, Fe₁.₁Sb and RuO₂
// as UK described them (2026-12-03).
window.SITE = window.SITE || {};
window.SITE.crystals = [
  { material: "Fe11Sb", label: "Fe₁.₁Sb", img: "assets/img/crystals/fe11sb.jpg", w: 564, h: 564, scale: "5 mm",
    method: "CVT · I₂" },
  { material: "RuO2",   label: "RuO₂",    img: "assets/img/crystals/ruo2.jpg",   w: 514, h: 514, scale: "5 mm",
    method: "RuO₂ powder heated in an alumina crucible" },
  { material: "VO2",    label: "VO₂",     img: "assets/img/crystals/vo2.jpg",    w: 569, h: 584, scale: "5 mm",
    method: "Self-flux · V₂O₅ melt",
    paper: { doi: "10.1007/s40042-025-01330-9", label: "JKPS 2025" } },
  // Full panel, label included: removing the label also clipped the upper-right crystal tip.
  { material: "NbSe2",  label: "NbSe₂",   img: "assets/img/crystals/nbse2.jpg",  w: 582, h: 584, scale: "5 mm",
    method: "CVT · I₂",
    paper: { doi: "10.1007/s40042-026-01632-6", label: "JKPS 2026" } },
  { material: "FeSe",   label: "FeSe",    phase: "Hexagonal phase",  img: "assets/img/crystals/fese-hex.jpg", w: 411, h: 411, scale: "5 mm",
    method: "CVT · AlCl₃", note: "Phase set by growth temperature" },
  { material: "FeSe",   label: "FeSe",    phase: "Tetragonal phase", img: "assets/img/crystals/fese-tet.jpg", w: 411, h: 411, scale: "5 mm",
    method: "CVT · AlCl₃", note: "Phase set by growth temperature" }
];
