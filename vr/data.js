// Byty, jejich místnosti, výchozí pohledy a přechody. Úhly jsou v radiánech.
window.VR_TOURS = {
  "3kk": {
    tiles: "tiles-2027",
    // Obývák se otevírá pohledem do kuchyně (yaw 0 je pohled na terasu)
    startId: "10-obvk",
    startView: { yaw: 2.95, pitch: 0.03, fov: 1.5708 },
    // Tlačítka na celé obrazovce: první místnost se otevře, další k tlačítku jen patří
    rooms: [
      { name: "Obývací pokoj", scenes: ["10-obvk"] },
      { name: "Kuchyně", scenes: ["9-kuchyn"] },
      { name: "Chodba", scenes: ["2-chodba---sted", "1-chodba"] },
      { name: "Ložnice", scenes: ["6-lonice---sted", "5-lonice---vstup"] },
      { name: "Dětský pokoj", scenes: ["7-dtsk-pokoj---vstup", "8-dtsk-pokoj---sted"] },
      { name: "Koupelna", scenes: ["3-koupelna"] },
      { name: "WC", scenes: ["4-wc"] },
      { name: "Vstup", scenes: ["0-vstup"] },
    ],
    scenes: [
      {
        id: "0-vstup",
        name: "Vstup",
        view: { yaw: 0.4313, pitch: 0.0868, fov: 1.4319 },
        links: [
          { target: "1-chodba", yaw: 0.5421, pitch: 0.6274, rotation: 0 },
        ],
      },
      {
        id: "1-chodba",
        name: "Chodba",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "0-vstup", yaw: -2.278, pitch: 0.7222, rotation: 0 },
          { target: "2-chodba---sted", yaw: -0.0473, pitch: 0.5976, rotation: 0 },
          { target: "3-koupelna", yaw: 2.8474, pitch: 0.6667, rotation: 0 },
          { target: "5-lonice---vstup", yaw: 1.4955, pitch: 0.7536, rotation: 0 },
          { target: "7-dtsk-pokoj---vstup", yaw: 0.5498, pitch: 0.6378, rotation: 0 },
        ],
      },
      {
        id: "2-chodba---sted",
        name: "Chodba - Střed",
        view: { yaw: 3.1416, pitch: 0, fov: 1.5708 },
        links: [
          { target: "4-wc", yaw: -1.0044, pitch: 0.7415, rotation: 0 },
          { target: "1-chodba", yaw: -2.9751, pitch: 0.7785, rotation: 0 },
          { target: "9-kuchyn", yaw: -0.1782, pitch: 0.4422, rotation: 0 },
          { target: "7-dtsk-pokoj---vstup", yaw: 2.249, pitch: 0.825, rotation: 0 },
        ],
      },
      {
        id: "3-koupelna",
        name: "Koupelna",
        view: { yaw: -0.2218, pitch: 0.0492, fov: 1.4319 },
        links: [
          { target: "1-chodba", yaw: 3.0324, pitch: 0.7494, rotation: 0 },
        ],
      },
      {
        id: "4-wc",
        name: "WC",
        view: { yaw: 0.0157, pitch: 0.1871, fov: 1.4319 },
        links: [
          { target: "2-chodba---sted", yaw: 1.7506, pitch: 0.8142, rotation: 0 },
        ],
      },
      {
        id: "5-lonice---vstup",
        name: "Ložnice - Vstup",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "1-chodba", yaw: -2.9997, pitch: 0.7231, rotation: 0 },
          { target: "6-lonice---sted", yaw: 0.0941, pitch: 0.4595, rotation: 0 },
        ],
      },
      {
        id: "6-lonice---sted",
        name: "Ložnice - Střed",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "5-lonice---vstup", yaw: 1.6829, pitch: 0.5103, rotation: 0 },
          { target: "1-chodba", yaw: 1.624, pitch: 0.2919, rotation: 0 },
        ],
      },
      {
        id: "7-dtsk-pokoj---vstup",
        name: "Dětský pokoj - Vstup",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "1-chodba", yaw: 2.6772, pitch: 0.6782, rotation: 0 },
          { target: "8-dtsk-pokoj---sted", yaw: -0.3575, pitch: 0.4874, rotation: 0 },
        ],
      },
      {
        id: "8-dtsk-pokoj---sted",
        name: "Dětský pokoj - Střed",
        view: { yaw: -0.4522, pitch: -0.0118, fov: 1.4011 },
        links: [
          { target: "7-dtsk-pokoj---vstup", yaw: 2.821, pitch: 0.5375, rotation: 0 },
          { target: "1-chodba", yaw: 2.7823, pitch: 0.2868, rotation: 0 },
        ],
      },
      {
        id: "9-kuchyn",
        name: "Kuchyně",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "10-obvk", yaw: 1.1361, pitch: 0.3274, rotation: 0 },
          { target: "2-chodba---sted", yaw: -3.0191, pitch: 0.6421, rotation: 0 },
        ],
      },
      {
        id: "10-obvk",
        name: "Obývák",
        view: { yaw: 0, pitch: 0, fov: 1.5708 },
        links: [
          { target: "9-kuchyn", yaw: 2.8076, pitch: 0.3748, rotation: 0 },
        ],
      },
    ],
  },
  "2kk": {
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
  },
};
