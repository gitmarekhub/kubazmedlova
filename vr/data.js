// Místnosti, výchozí pohledy a přechody mezi nimi. Úhly jsou v radiánech.
window.VR_SCENES = [
  {
    id: "0-vstup",
    name: "Vstup",
    view: { yaw: 0.3951, pitch: 0.0052, fov: 1.4011 },
    links: [
      { target: "1-chodba", yaw: 0.4711, pitch: 0.626, rotation: 0 },
    ],
  },
  {
    id: "1-chodba",
    name: "Chodba",
    view: { yaw: 0, pitch: 0, fov: 1.5708 },
    links: [
      { target: "0-vstup", yaw: -2.4005, pitch: 0.6723, rotation: 0 },
      { target: "2-chodba---sted", yaw: -0.0237, pitch: 0.5042, rotation: 0 },
      { target: "3-koupelna", yaw: 2.7987, pitch: 0.6835, rotation: 0 },
      { target: "5-lonice---vstup", yaw: 1.5129, pitch: 0.5742, rotation: 0 },
      { target: "7-dtsk-pokoj---vstup", yaw: 0.5607, pitch: 0.5842, rotation: 0 },
    ],
  },
  {
    id: "2-chodba---sted",
    name: "Chodba - Střed",
    view: { yaw: 0, pitch: 0, fov: 1.5708 },
    links: [
      { target: "4-wc", yaw: -1.034, pitch: 0.7588, rotation: 0 },
      { target: "1-chodba", yaw: -2.9853, pitch: 0.7089, rotation: 0 },
      { target: "9-kuchyn", yaw: -0.1812, pitch: 0.3706, rotation: 0 },
      { target: "7-dtsk-pokoj---vstup", yaw: 2.1029, pitch: 0.6832, rotation: 0 },
    ],
  },
  {
    id: "3-koupelna",
    name: "Koupelna",
    view: { yaw: -0.3478, pitch: 0.1091, fov: 1.4011 },
    links: [
      { target: "1-chodba", yaw: 2.9954, pitch: 0.6634, rotation: 0 },
    ],
  },
  {
    id: "4-wc",
    name: "WC",
    view: { yaw: -0.1579, pitch: 0.5108, fov: 1.4011 },
    links: [
      { target: "2-chodba---sted", yaw: 1.6928, pitch: 0.8297, rotation: 0 },
    ],
  },
  {
    id: "5-lonice---vstup",
    name: "Ložnice - Vstup",
    view: { yaw: 0, pitch: 0, fov: 1.5708 },
    links: [
      { target: "1-chodba", yaw: -2.9926, pitch: 0.7161, rotation: 0 },
      { target: "6-lonice---sted", yaw: 0.1215, pitch: 0.4295, rotation: 0 },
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
      { target: "1-chodba", yaw: 2.6624, pitch: 0.6883, rotation: 0 },
      { target: "8-dtsk-pokoj---sted", yaw: -0.4109, pitch: 0.4769, rotation: 0 },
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
      { target: "10-obvk", yaw: 1.121, pitch: 0.3751, rotation: 0 },
      { target: "2-chodba---sted", yaw: -2.9131, pitch: 0.6951, rotation: 0 },
    ],
  },
  {
    id: "10-obvk",
    name: "Obývák",
    view: { yaw: 0, pitch: 0, fov: 1.5708 },
    links: [
      { target: "9-kuchyn", yaw: 2.8342, pitch: 0.3824, rotation: 0 },
    ],
  },
];
