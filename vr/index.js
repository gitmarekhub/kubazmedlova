/*
 * Copyright 2016 Google Inc. All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
'use strict';

(function() {
  var Marzipano = window.Marzipano;
  var bowser = window.bowser;
  var screenfull = window.screenfull;
  var data = window.APP_DATA;

  // Grab elements from DOM.
  var panoElement = document.querySelector('#pano');
  var sceneNameElement = document.querySelector('#titleBar .sceneName');
  var sceneListElement = document.querySelector('#sceneList');
  var sceneElements = document.querySelectorAll('#sceneList .scene');
  var sceneListToggleElement = document.querySelector('#sceneListToggle');
  var autorotateToggleElement = document.querySelector('#autorotateToggle');
  var fullscreenToggleElement = document.querySelector('#fullscreenToggle');

  // Detect desktop or mobile mode.
  if (window.matchMedia) {
    var setMode = function() {
      if (mql.matches) {
        document.body.classList.remove('desktop');
        document.body.classList.add('mobile');
      } else {
        document.body.classList.remove('mobile');
        document.body.classList.add('desktop');
      }
    };
    var mql = matchMedia("(max-width: 500px), (max-height: 500px)");
    setMode();
    mql.addListener(setMode);
  } else {
    document.body.classList.add('desktop');
  }

  // Prohlídka vložená do webu (styly na konci style.css).
  if (window.parent !== window) {
    document.body.classList.add('embedded');
  }

  // Detect whether we are on a touch device.
  document.body.classList.add('no-touch');
  window.addEventListener('touchstart', function() {
    document.body.classList.remove('no-touch');
    document.body.classList.add('touch');
  });

  // Use tooltip fallback mode on IE < 11.
  if (bowser.msie && parseFloat(bowser.version) < 11) {
    document.body.classList.add('tooltip-fallback');
  }

  // Viewer options.
  var viewerOpts = {
    controls: {
      mouseViewMode: data.settings.mouseViewMode
    }
  };

  // Initialize viewer.
  var viewer = new Marzipano.Viewer(panoElement, viewerOpts);

  // Create scenes.
  var scenes = data.scenes.map(function(data) {
    var urlPrefix = "tiles-1500";
    var source = Marzipano.ImageUrlSource.fromString(
      urlPrefix + "/" + data.id + "/{z}/{f}/{y}/{x}.webp",
      { cubeMapPreviewUrl: urlPrefix + "/" + data.id + "/preview.jpg",
        // Výchozí 4 dlaždice najednou jsou na mobilu pomalé.
        concurrency: 16 });
    var geometry = new Marzipano.CubeGeometry(data.levels);

    var limiter = Marzipano.RectilinearView.limit.traditional(data.faceSize, 100*Math.PI/180, 120*Math.PI/180);
    var view = new Marzipano.RectilinearView(data.initialViewParameters, limiter);

    var scene = viewer.createScene({
      source: source,
      geometry: geometry,
      view: view,
      // Náhledy ostatních místností by zdržovaly tu první (viz prefetchNeighbours).
      pinFirstLevel: false
    });

    // Create link hotspots.
    data.linkHotspots.forEach(function(hotspot) {
      var element = createLinkHotspotElement(hotspot);
      scene.hotspotContainer().createHotspot(element, { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });

    // Create info hotspots.
    data.infoHotspots.forEach(function(hotspot) {
      var element = createInfoHotspotElement(hotspot);
      scene.hotspotContainer().createHotspot(element, { yaw: hotspot.yaw, pitch: hotspot.pitch });
    });

    return {
      data: data,
      scene: scene,
      view: view
    };
  });

  // Set up autorotate, if enabled.
  var autorotate = Marzipano.autorotate({
    yawSpeed: 0.03,
    targetPitch: 0,
    targetFov: Math.PI/2
  });
  if (data.settings.autorotateEnabled) {
    autorotateToggleElement.classList.add('enabled');
  }

  // Set handler for autorotate toggle.
  autorotateToggleElement.addEventListener('click', toggleAutorotate);

  // Jakmile návštěvník sáhne na prohlídku, sama se už otáčet nezačne.
  ['mousedown', 'touchstart'].forEach(function(type) {
    panoElement.addEventListener(type, function() {
      autorotateToggleElement.classList.remove('enabled');
      stopAutorotate();
    }, { passive: true });
  });

  // Prst v prohlídce jen otáčí pohledem, stránka pod ní se nehýbe.
  document.addEventListener('touchmove', function(event) {
    if (event.cancelable && !roomsElement.contains(event.target)) {
      event.preventDefault();
    }
  }, { passive: false });

  // Místnosti na celé obrazovce (na stránce jsou tlačítka vedle prohlídky).
  var roomsElement = document.createElement('div');
  roomsElement.id = 'rooms';
  var rooms = [
    { name: 'Obývací pokoj', scenes: ['10-obvk'] },
    { name: 'Kuchyně', scenes: ['9-kuchyn'] },
    { name: 'Chodba', scenes: ['2-chodba---sted', '1-chodba'] },
    { name: 'Ložnice', scenes: ['6-lonice---sted', '5-lonice---vstup'] },
    { name: 'Dětský pokoj', scenes: ['8-dtsk-pokoj---sted', '7-dtsk-pokoj---vstup'] },
    { name: 'Koupelna', scenes: ['3-koupelna'] },
    { name: 'WC', scenes: ['4-wc'] },
    { name: 'Vstup', scenes: ['0-vstup'] }
  ];
  rooms.forEach(function(room) {
    room.button = document.createElement('button');
    room.button.type = 'button';
    room.button.textContent = room.name;
    room.button.addEventListener('click', function() {
      goToRoom(room.scenes[0]);
    });
    roomsElement.appendChild(room.button);
  });
  document.body.appendChild(roomsElement);

  function updateRooms(id) {
    rooms.forEach(function(room) {
      var isCurrent = room.scenes.indexOf(id) !== -1;
      room.button.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      if (isCurrent) {
        roomsElement.scrollLeft = room.button.offsetLeft -
          (roomsElement.clientWidth - room.button.offsetWidth) / 2;
      }
    });
  }

  function setFullscreenState(open) {
    fullscreenToggleElement.classList.toggle('enabled', open);
    document.body.classList.toggle('is-fullscreen', open);
    scenes.forEach(function(item) {
      if (item.scene === viewer.scene()) {
        updateRooms(item.data.id);
      }
    });
  }

  fullscreenToggleElement.setAttribute('role', 'button');
  fullscreenToggleElement.setAttribute('aria-label', 'Celá obrazovka');

  // Set up fullscreen mode, if supported.
  if (screenfull.enabled && data.settings.fullscreenButton) {
    document.body.classList.add('fullscreen-enabled');
    fullscreenToggleElement.addEventListener('click', function() {
      screenfull.toggle();
    });
    screenfull.on('change', function() {
      setFullscreenState(screenfull.isFullscreen);
    });
  } else if (window.parent !== window) {
    // iPhone celou obrazovku pro prvky stránky neumí, prohlídku přes celé okno
    // roztáhne stránka (js/vr.js).
    document.body.classList.add('fullscreen-enabled');
    fullscreenToggleElement.addEventListener('click', function() {
      window.parent.postMessage({ vrFull: 'toggle' }, '*');
    });
  } else {
    document.body.classList.add('fullscreen-disabled');
  }

  // Set handler for scene list toggle.
  sceneListToggleElement.addEventListener('click', toggleSceneList);

  // Start with the scene list open on desktop.
  // (na webu jsou tlačítka místností vedle prohlídky, tam zůstane zavřený)
  if (!document.body.classList.contains('mobile') && window.parent === window) {
    showSceneList();
  }

  // Set handler for scene switch.
  scenes.forEach(function(scene) {
    var el = document.querySelector('#sceneList .scene[data-id="' + scene.data.id + '"]');
    el.addEventListener('click', function() {
      switchScene(scene);
      // On mobile, hide scene list after selecting a scene.
      if (document.body.classList.contains('mobile')) {
        hideSceneList();
      }
    });
  });

  // DOM elements for view controls.
  var viewUpElement = document.querySelector('#viewUp');
  var viewDownElement = document.querySelector('#viewDown');
  var viewLeftElement = document.querySelector('#viewLeft');
  var viewRightElement = document.querySelector('#viewRight');
  var viewInElement = document.querySelector('#viewIn');
  var viewOutElement = document.querySelector('#viewOut');

  // Dynamic parameters for controls.
  var velocity = 0.7;
  var friction = 3;

  // Associate view controls with elements.
  var controls = viewer.controls();
  controls.registerMethod('upElement',    new Marzipano.ElementPressControlMethod(viewUpElement,     'y', -velocity, friction), true);
  controls.registerMethod('downElement',  new Marzipano.ElementPressControlMethod(viewDownElement,   'y',  velocity, friction), true);
  controls.registerMethod('leftElement',  new Marzipano.ElementPressControlMethod(viewLeftElement,   'x', -velocity, friction), true);
  controls.registerMethod('rightElement', new Marzipano.ElementPressControlMethod(viewRightElement,  'x',  velocity, friction), true);
  controls.registerMethod('inElement',    new Marzipano.ElementPressControlMethod(viewInElement,  'zoom', -velocity, friction), true);
  controls.registerMethod('outElement',   new Marzipano.ElementPressControlMethod(viewOutElement, 'zoom',  velocity, friction), true);

  function sanitize(s) {
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;');
  }

  function switchScene(scene, viewParameters) {
    stopAutorotate();
    scene.view.setParameters(viewParameters || scene.data.initialViewParameters);
    scene.scene.switchTo();
    startAutorotate();
    updateSceneName(scene);
    updateSceneList(scene);
    updateRooms(scene.data.id);
    // Ohlásit stránce, ve které místnosti návštěvník je.
    if (window.parent !== window) {
      window.parent.postMessage({ vrScene: scene.data.id }, '*');
    }
  }

  function updateSceneName(scene) {
    sceneNameElement.innerHTML = sanitize(scene.data.name);
  }

  function updateSceneList(scene) {
    for (var i = 0; i < sceneElements.length; i++) {
      var el = sceneElements[i];
      if (el.getAttribute('data-id') === scene.data.id) {
        el.classList.add('current');
      } else {
        el.classList.remove('current');
      }
    }
  }

  function showSceneList() {
    sceneListElement.classList.add('enabled');
    sceneListToggleElement.classList.add('enabled');
  }

  function hideSceneList() {
    sceneListElement.classList.remove('enabled');
    sceneListToggleElement.classList.remove('enabled');
  }

  function toggleSceneList() {
    sceneListElement.classList.toggle('enabled');
    sceneListToggleElement.classList.toggle('enabled');
  }

  function startAutorotate() {
    if (!autorotateToggleElement.classList.contains('enabled')) {
      return;
    }
    viewer.startMovement(autorotate);
    viewer.setIdleMovement(3000, autorotate);
  }

  function stopAutorotate() {
    viewer.stopMovement();
    viewer.setIdleMovement(Infinity);
  }

  function toggleAutorotate() {
    if (autorotateToggleElement.classList.contains('enabled')) {
      autorotateToggleElement.classList.remove('enabled');
      stopAutorotate();
    } else {
      autorotateToggleElement.classList.add('enabled');
      startAutorotate();
    }
  }

  function createLinkHotspotElement(hotspot) {

    // Create wrapper element to hold icon and tooltip.
    var wrapper = document.createElement('div');
    wrapper.classList.add('hotspot');
    wrapper.classList.add('link-hotspot');

    // Create image element.
    var icon = document.createElement('img');
    icon.src = 'img/link.png';
    icon.classList.add('link-hotspot-icon');

    // Set rotation transform.
    var transformProperties = [ '-ms-transform', '-webkit-transform', 'transform' ];
    for (var i = 0; i < transformProperties.length; i++) {
      var property = transformProperties[i];
      icon.style[property] = 'rotate(' + hotspot.rotation + 'rad)';
    }

    // Add click event handler.
    wrapper.addEventListener('click', function() {
      switchScene(findSceneById(hotspot.target));
    });

    // Prevent touch and scroll events from reaching the parent element.
    // This prevents the view control logic from interfering with the hotspot.
    stopTouchAndScrollEventPropagation(wrapper);

    // Create tooltip element.
    var tooltip = document.createElement('div');
    tooltip.classList.add('hotspot-tooltip');
    tooltip.classList.add('link-hotspot-tooltip');
    tooltip.innerHTML = findSceneDataById(hotspot.target).name;

    wrapper.appendChild(icon);
    wrapper.appendChild(tooltip);

    return wrapper;
  }

  function createInfoHotspotElement(hotspot) {

    // Create wrapper element to hold icon and tooltip.
    var wrapper = document.createElement('div');
    wrapper.classList.add('hotspot');
    wrapper.classList.add('info-hotspot');

    // Create hotspot/tooltip header.
    var header = document.createElement('div');
    header.classList.add('info-hotspot-header');

    // Create image element.
    var iconWrapper = document.createElement('div');
    iconWrapper.classList.add('info-hotspot-icon-wrapper');
    var icon = document.createElement('img');
    icon.src = 'img/info.png';
    icon.classList.add('info-hotspot-icon');
    iconWrapper.appendChild(icon);

    // Create title element.
    var titleWrapper = document.createElement('div');
    titleWrapper.classList.add('info-hotspot-title-wrapper');
    var title = document.createElement('div');
    title.classList.add('info-hotspot-title');
    title.innerHTML = hotspot.title;
    titleWrapper.appendChild(title);

    // Create close element.
    var closeWrapper = document.createElement('div');
    closeWrapper.classList.add('info-hotspot-close-wrapper');
    var closeIcon = document.createElement('img');
    closeIcon.src = 'img/close.png';
    closeIcon.classList.add('info-hotspot-close-icon');
    closeWrapper.appendChild(closeIcon);

    // Construct header element.
    header.appendChild(iconWrapper);
    header.appendChild(titleWrapper);
    header.appendChild(closeWrapper);

    // Create text element.
    var text = document.createElement('div');
    text.classList.add('info-hotspot-text');
    text.innerHTML = hotspot.text;

    // Place header and text into wrapper element.
    wrapper.appendChild(header);
    wrapper.appendChild(text);

    // Create a modal for the hotspot content to appear on mobile mode.
    var modal = document.createElement('div');
    modal.innerHTML = wrapper.innerHTML;
    modal.classList.add('info-hotspot-modal');
    document.body.appendChild(modal);

    var toggle = function() {
      wrapper.classList.toggle('visible');
      modal.classList.toggle('visible');
    };

    // Show content when hotspot is clicked.
    wrapper.querySelector('.info-hotspot-header').addEventListener('click', toggle);

    // Hide content when close icon is clicked.
    modal.querySelector('.info-hotspot-close-wrapper').addEventListener('click', toggle);

    // Prevent touch and scroll events from reaching the parent element.
    // This prevents the view control logic from interfering with the hotspot.
    stopTouchAndScrollEventPropagation(wrapper);

    return wrapper;
  }

  // Prevent touch and scroll events from reaching the parent element.
  function stopTouchAndScrollEventPropagation(element, eventList) {
    var eventList = [ 'touchstart', 'touchmove', 'touchend', 'touchcancel',
                      'wheel', 'mousewheel' ];
    for (var i = 0; i < eventList.length; i++) {
      element.addEventListener(eventList[i], function(event) {
        event.stopPropagation();
      });
    }
  }

  function findSceneById(id) {
    for (var i = 0; i < scenes.length; i++) {
      if (scenes[i].data.id === id) {
        return scenes[i];
      }
    }
    return null;
  }

  function findSceneDataById(id) {
    for (var i = 0; i < data.scenes.length; i++) {
      if (data.scenes[i].id === id) {
        return data.scenes[i];
      }
    }
    return null;
  }

  // Úvodní místnost a směr pohledu. Obývák se otevírá pohledem do kuchyně
  // (yaw = otočení v radiánech, 0 je pohled na terasu).
  var START_ID = '10-obvk';
  var START_VIEW = { yaw: 2.95, pitch: 0.03, fov: Math.PI/2 };

  function goToRoom(id) {
    var scene = findSceneById(id);
    if (scene) {
      switchScene(scene, id === START_ID ? START_VIEW : null);
    }
  }

  // Zprávy ze stránky (js/vr.js): tlačítka místností a roztažení na celé okno.
  window.addEventListener('message', function(event) {
    if (event.source !== window.parent || !event.data) {
      return;
    }
    if (event.data.vrGo) {
      goToRoom(event.data.vrGo);
    }
    if (typeof event.data.vrFull === 'boolean') {
      setFullscreenState(event.data.vrFull);
    }
  });

  // Až je místnost celá ostrá, stáhnou se dopředu náhledy sousedních,
  // aby přechod do nich nezačínal prázdnou plochou.
  var prefetched = {};
  viewer.stage().addEventListener('renderComplete', function(stable) {
    var current = viewer.scene();
    if (!stable || !current) {
      return;
    }
    scenes.forEach(function(item) {
      if (item.scene === current) {
        prefetchNeighbours(item.data);
      }
    });
  });

  function prefetchNeighbours(sceneData) {
    if (prefetched[sceneData.id]) {
      return;
    }
    prefetched[sceneData.id] = true;
    sceneData.linkHotspots.forEach(function(hotspot) {
      var path = 'tiles-1500/' + hotspot.target + '/';
      new Image().src = path + 'preview.jpg';
      ['f', 'b', 'l', 'r', 'u', 'd'].forEach(function(face) {
        new Image().src = path + '1/' + face + '/0/0.webp';
      });
    });
  }

  // Display the initial scene.
  goToRoom(START_ID);

})();
