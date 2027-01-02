// Virtuální prohlídka, postavená na knihovně Marzipano (vendor/marzipano.js)
(() => {
  // Byt z adresy, třeba index.html?byt=2kk. Bez něj se otevře 3+kk.
  const flat = new URLSearchParams(window.location.search).get("byt");
  const TOUR = window.VR_TOURS[flat] || window.VR_TOURS["3kk"];

  // Jen počítač s myší stahuje větší obrázky, když je byt má
  const large =
    TOUR.tilesDesktop &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const TILES = large ? TOUR.tilesDesktop : TOUR.tiles;
  const START_ID = TOUR.startId;
  const START_VIEW = TOUR.startView;

  const FACES = ["f", "b", "l", "r", "u", "d"];
  const FACE_SIZE = large ? 2560 : 1500; // strana krychle v px
  const LEVELS = [
    // rozmazaný náhled
    { tileSize: FACE_SIZE / 10, size: FACE_SIZE / 10, fallbackOnly: true },
    { tileSize: FACE_SIZE / 2, size: FACE_SIZE / 2 },
    { tileSize: FACE_SIZE / 2, size: FACE_SIZE },
  ];

  const pano = document.getElementById("pano");
  const fullscreenButton = document.getElementById("fullscreen");
  const roomsBar = document.getElementById("rooms");
  const roomButtons = TOUR.rooms.map((room) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = room.name;
    button.dataset.scenes = room.scenes.join(" ");
    roomsBar.append(button);
    return button;
  });
  const embedded = window.parent !== window;

  const viewer = new Marzipano.Viewer(pano, {
    controls: { mouseViewMode: "drag" },
  });
  const limiter = Marzipano.RectilinearView.limit.traditional(
    FACE_SIZE,
    (100 * Math.PI) / 180,
    (120 * Math.PI) / 180,
  );

  const scenes = new Map();
  let currentId;

  // ===== SCÉNY =====

  TOUR.scenes.forEach((data) => {
    const path = `${TILES}/${data.id}`;
    const view = new Marzipano.RectilinearView(data.view, limiter);
    const scene = viewer.createScene({
      source: Marzipano.ImageUrlSource.fromString(
        `${path}/{z}/{f}/{y}/{x}.webp`,
        {
          cubeMapPreviewUrl: `${path}/preview.jpg`,
          concurrency: 16, // výchozí 4 dlaždice najednou jsou na mobilu pomalé
        },
      ),
      geometry: new Marzipano.CubeGeometry(LEVELS),
      view,
    });

    data.links.forEach((link) => {
      scene
        .hotspotContainer()
        .createHotspot(createHotspot(link), { yaw: link.yaw, pitch: link.pitch });
    });

    scenes.set(data.id, { data, scene, view });
  });

  function createHotspot(link) {
    const element = document.createElement("div");
    element.className = "hotspot";

    const icon = document.createElement("img");
    icon.src = "img/link.webp";
    icon.alt = "";
    icon.style.transform = `rotate(${link.rotation}rad)`;

    const label = document.createElement("span");
    label.textContent = TOUR.scenes.find((s) => s.id === link.target).name;

    element.append(icon, label);
    element.addEventListener("click", () => switchScene(link.target));

    // Dotyk na šipce nesmí zároveň otáčet pohledem
    ["touchstart", "touchmove", "touchend", "touchcancel", "wheel"].forEach(
      (type) => {
        element.addEventListener(type, (e) => e.stopPropagation(), {
          passive: true,
        });
      },
    );
    return element;
  }

  function switchScene(id, startView) {
    const item = scenes.get(id);
    if (!item) return;

    currentId = id;
    stopAutorotate();
    item.view.setParameters(startView || item.data.view);
    item.scene.switchTo();
    startAutorotate();
    updateRooms();
    if (embedded) window.parent.postMessage({ vrScene: id }, "*");
  }

  function goToRoom(id) {
    switchScene(id, id === START_ID ? START_VIEW : undefined);
  }

  // ===== SAMOVOLNÉ OTÁČENÍ =====
  // Jakmile návštěvník sáhne na prohlídku, znovu už nezačne

  const autorotate = Marzipano.autorotate({
    yawSpeed: 0.03,
    targetPitch: 0,
    targetFov: Math.PI / 2,
  });
  let touched = false;

  function startAutorotate() {
    if (touched) return;
    viewer.startMovement(autorotate);
    viewer.setIdleMovement(3000, autorotate);
  }

  function stopAutorotate() {
    viewer.stopMovement();
    viewer.setIdleMovement(Infinity);
  }

  ["mousedown", "touchstart"].forEach((type) => {
    pano.addEventListener(
      type,
      () => {
        touched = true;
        stopAutorotate();
      },
      { passive: true },
    );
  });

  // Prst v prohlídce jen otáčí pohledem, stránka pod ní se nehýbe
  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.cancelable && !roomsBar.contains(e.target)) e.preventDefault();
    },
    { passive: false },
  );

  // ===== MÍSTNOSTI NA CELÉ OBRAZOVCE =====

  roomButtons.forEach((button) => {
    button.addEventListener("click", () => {
      goToRoom(button.dataset.scenes.split(" ")[0]);
    });
  });

  function updateRooms() {
    roomButtons.forEach((button) => {
      const isCurrent = button.dataset.scenes.split(" ").includes(currentId);
      button.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      if (isCurrent) {
        roomsBar.scrollLeft =
          button.offsetLeft - (roomsBar.clientWidth - button.offsetWidth) / 2;
      }
    });
  }

  // ===== CELÁ OBRAZOVKA =====

  function setFullscreen(open) {
    document.body.classList.toggle("is-fullscreen", open);
    fullscreenButton.setAttribute(
      "aria-label",
      open ? "Zavřít celou obrazovku" : "Celá obrazovka",
    );
    updateRooms();
  }

  if (screenfull.enabled) {
    fullscreenButton.hidden = false;
    fullscreenButton.addEventListener("click", () => screenfull.toggle());
    screenfull.on("change", () => setFullscreen(screenfull.isFullscreen));
  } else if (embedded) {
    // iPhone celou obrazovku pro prvky stránky neumí, prohlídku přes celé okno
    // roztáhne stránka (js/vr.js)
    fullscreenButton.hidden = false;
    fullscreenButton.addEventListener("click", () => {
      window.parent.postMessage({ vrFull: "toggle" }, "*");
    });
  }

  // Zprávy ze stránky (js/vr.js): tlačítka místností a roztažení na celé okno
  window.addEventListener("message", (e) => {
    if (!embedded || e.source !== window.parent || !e.data) return;
    if (e.data.vrGo) goToRoom(e.data.vrGo);
    if (typeof e.data.vrFull === "boolean") setFullscreen(e.data.vrFull);
  });

  // ===== NAČÍTÁNÍ DOPŘEDU =====
  // Až je místnost celá ostrá, stáhnou se náhledy sousedních,
  // aby přechod do nich nezačínal prázdnou plochou

  const prefetched = new Set();

  viewer.stage().addEventListener("renderComplete", (stable) => {
    if (!stable || prefetched.has(currentId)) return;
    prefetched.add(currentId);
    scenes.get(currentId).data.links.forEach(({ target }) => {
      new Image().src = `${TILES}/${target}/preview.jpg`;
      FACES.forEach((face) => {
        new Image().src = `${TILES}/${target}/1/${face}/0/0.webp`;
      });
    });
  });

  goToRoom(START_ID);
})();
