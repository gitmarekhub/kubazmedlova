// Byt 2+kk, načítá se až po data.js. Teď je schovaný, vr/index.html ho nenačítá.
window.VR_TOURS["2kk"] = {
  tiles: "tiles-2kk",
  startId: "8-obvk",
  startView: { yaw: 0, pitch: 0, fov: 1.5708 },
  // Tlačítka na celé obrazovce: první místnost se otevře, další k tlačítku jen patří
  rooms: [
    { name: "Obývací pokoj", scenes: ["8-obvk"] },
    { name: "Kuchyně", scenes: ["7-kuchyn"] },
    { name: "Chodba", scenes: ["2-chodba"] },
    { name: "Ložnice", scenes: ["6-lonice", "5-lonice---vstup"] },
    { name: "Šatna", scenes: ["1-atna"] },
    { name: "Koupelna", scenes: ["4-koupelna"] },
    { name: "WC", scenes: ["3-wc"] },
    { name: "Vstup", scenes: ["0-vstup"] },
  ],
  scenes: [
    {
      id: "0-vstup",
      name: "Vstup",
      view: { yaw: 0, pitch: 0, fov: 1.5708 },
      links: [
        { target: "1-atna", yaw: 1.1691, pitch: 0.6046, rotation: 0 },
        { target: "2-chodba", yaw: -0.0004, pitch: 0.559, rotation: 0 },
        { target: "3-wc", yaw: -1.4432, pitch: 0.8374, rotation: 0 },
      ],
    },
    {
      id: "1-atna",
      name: "Šatna",
      view: { yaw: 0, pitch: 0, fov: 1.5708 },
      links: [
        { target: "0-vstup", yaw: 2.8947, pitch: 0.658, rotation: 0 },
        { target: "2-chodba", yaw: -2.6898, pitch: 0.5915, rotation: 0 },
        { target: "3-wc", yaw: 2.9461, pitch: 0.4562, rotation: 0 },
        { target: "4-koupelna", yaw: -2.5995, pitch: 0.3697, rotation: 0 },
      ],
    },
    {
      id: "2-chodba",
      name: "Chodba",
      view: { yaw: 0, pitch: 0, fov: 1.5708 },
      links: [
        { target: "4-koupelna", yaw: -1.1365, pitch: 0.6462, rotation: 0 },
        { target: "0-vstup", yaw: -3.1337, pitch: 0.707, rotation: 0 },
        { target: "1-atna", yaw: 2.2428, pitch: 0.6399, rotation: 0 },
        { target: "5-lonice---vstup", yaw: -0.0075, pitch: 0.5423, rotation: 0 },
        { target: "7-kuchyn", yaw: 0.5655, pitch: 0.6336, rotation: 0 },
      ],
    },
    {
      id: "3-wc",
      name: "WC",
      view: { yaw: 0, pitch: 0.3279, fov: 1.4319 },
      links: [
        { target: "0-vstup", yaw: -3.1382, pitch: 0.8049, rotation: 0 },
        { target: "1-atna", yaw: 2.9202, pitch: 0.4331, rotation: 0 },
      ],
    },
    {
      id: "4-koupelna",
      name: "Koupelna",
      view: { yaw: -0.55, pitch: 0.0225, fov: 1.5708 },
      links: [
        { target: "2-chodba", yaw: -2.8297, pitch: 0.7082, rotation: 0 },
      ],
    },
    {
      id: "5-lonice---vstup",
      name: "Ložnice - Vstup",
      view: { yaw: 0, pitch: 0, fov: 1.5708 },
      links: [
        { target: "6-lonice", yaw: -0.0165, pitch: 0.4089, rotation: 0 },
        { target: "2-chodba", yaw: 3.0797, pitch: 0.5961, rotation: 0 },
      ],
    },
    {
      id: "6-lonice",
      name: "Ložnice",
      view: { yaw: -1.24, pitch: 0.0375, fov: 1.5708 },
      links: [
        { target: "5-lonice---vstup", yaw: -1.6118, pitch: 0.3285, rotation: 0 },
      ],
    },
    {
      id: "7-kuchyn",
      name: "Kuchyně",
      view: { yaw: -1.45, pitch: 0, fov: 1.5708 },
      links: [
        { target: "8-obvk", yaw: -1.6231, pitch: 0.3145, rotation: 0 },
        { target: "2-chodba", yaw: 3.14, pitch: 0.5772, rotation: 0 },
      ],
    },
    {
      id: "8-obvk",
      name: "Obývák",
      view: { yaw: 0, pitch: 0, fov: 1.5708 },
      links: [
        { target: "7-kuchyn", yaw: -3.0631, pitch: 0.1808, rotation: 0 },
        { target: "2-chodba", yaw: -2.6424, pitch: 0.3315, rotation: 0 },
      ],
    },
  ],
};
