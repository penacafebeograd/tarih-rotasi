import projectionScript from './globe-projection';
import land from './globe-land.json';
import terrainImage from './globe-terrain';

// Serialized into a local WebView document. This function has no external references.
const globeProgram = String.raw`(function startGlobe(landGeometry, terrainUrl) {
  const canvas = document.querySelector('canvas');
  const context = canvas.getContext('2d');
  const projection = window.d3.geoOrthographic().precision(.6);
  const path = window.d3.geoPath(projection, context);
  const grid = window.d3.geoGraticule10();
  const sphere = {type: 'Sphere'};
  const pointers = new Map();
  const terrainSize = 256;
  const terrainCanvas = document.createElement('canvas');
  terrainCanvas.width = terrainCanvas.height = terrainSize;
  const terrainContext = terrainCanvas.getContext('2d');
  const terrainPixels = terrainContext.createImageData(terrainSize, terrainSize);
  const texture = new Image();
  let texturePixels, textureWidth, textureHeight;
  let areaCenters = [];
  let longitude = -22;
  let latitude = 42;
  let zoom = 1;
  let width, height, radius, requested;
  let selected = null;
  let frame = {areas: [], places: [], routes: [], dark: false, borders: true, markers: true};
  let pinchDistance = 0;

  texture.onload = () => {
    const source = document.createElement('canvas');
    source.width = textureWidth = texture.naturalWidth;
    source.height = textureHeight = texture.naturalHeight;
    const ctx = source.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(texture, 0, 0);
    texturePixels = ctx.getImageData(0, 0, textureWidth, textureHeight).data;
    update();
  };
  texture.src = terrainUrl;

  function drawGeometry(geometry, fill, stroke, lineWidth = 1) {
    context.beginPath();
    path(geometry);
    if (fill) {
      context.fillStyle = fill;
      context.fill();
    }
    if (stroke) {
      context.lineWidth = lineWidth;
      context.strokeStyle = stroke;
      context.stroke();
    }
  }

  function pointVisible(coordinates) {
    const center = [-longitude, latitude];
    return window.d3.geoDistance(center, coordinates) < Math.PI / 2 - .022;
  }

  function drawRelief(dark) {
    if (!texturePixels) return;
    const phi = latitude * Math.PI / 180;
    const sin = Math.sin(phi), cos = Math.cos(phi);
    const lon = -longitude / 360 + .5;
    const scale = radius * zoom;
    const cr = dark ? 26 : 71, cg = dark ? 43 : 90, cb = dark ? 41 : 72;
    const dr = dark ? 111 : 172, dg = dark ? 101 : 147, db = dark ? 72 : 124;
    const rgba = terrainPixels.data;
    for (let row = 0; row < terrainSize; row++) {
      const y = (height / 2 - (row + .5) * height / terrainSize) / scale;
      for (let col = 0; col < terrainSize; col++) {
        const x = ((col + .5) * width / terrainSize - width / 2) / scale;
        const depth = 1 - x * x - y * y;
        const offset = (row * terrainSize + col) * 4;
        if (depth <= 0) {rgba[offset + 3] = 0; continue;}
        const z = Math.sqrt(depth);
        const u = lon + Math.atan2(x, z * cos - y * sin) / (2 * Math.PI);
        const v = .5 - Math.asin(Math.max(-1, Math.min(1, y * cos + z * sin))) / Math.PI;
        const tx = Math.floor((u - Math.floor(u)) * textureWidth);
        const ty = Math.min(textureHeight - 1, Math.floor(v * textureHeight));
        const shade = Math.max(0, (texturePixels[(ty * textureWidth + tx) * 4] - 55) / 200);
        rgba[offset] = cr + dr * shade;
        rgba[offset + 1] = cg + dg * shade;
        rgba[offset + 2] = cb + db * shade;
        rgba[offset + 3] = 255;
      }
    }
    terrainContext.putImageData(terrainPixels, 0, 0);
    context.save();
    context.beginPath();
    path(landGeometry);
    context.clip();
    context.drawImage(terrainCanvas, 0, 0, width, height);
    context.restore();
  }

  function drawLabels(dark) {
    const placed = [];
    const candidates = [];
    frame.places.forEach(place => {
      if (place.visible !== false && (place.archaeological || zoom > 1.3)) candidates.push([place.name, place.coordinates, true]);
    });
    if (frame.borders) for (let i = 0; i < frame.areas.length; i++) {
      if (frame.areas[i].area < 140000 / (zoom * zoom)) break;
      const record = frame.areas[i];
      if (!record.name.startsWith('(') && areaCenters[i]) candidates.push([record.name, areaCenters[i], false]);
    }
    for (const [name, coordinate, marker] of candidates) {
      if (!coordinate || !pointVisible(coordinate)) continue;
      const [x, y] = projection(coordinate);
      context.font = (marker ? '600 11px' : 'bold 11px') + ' sans-serif';
      const w = context.measureText(name).width;
      const left = marker ? x + 7 : x - w / 2, top = y - (marker ? 15 : 9);
      if (left < 4 || top < 4 || left + w > width - 4 || top + 13 > height - 4 ||
          placed.some(p => left < p[2] + 5 && left + w > p[0] - 5 && top < p[3] + 3 && top + 13 > p[1] - 3)) continue;
      placed.push([left, top, left + w, top + 13]);
      context.textAlign = 'left';
      context.lineWidth = 3;
      context.strokeStyle = dark ? '#172b2b' : '#f6edda';
      context.strokeText(name, left, top + 10);
      context.fillStyle = dark ? '#f0e4c6' : '#253632';
      context.fillText(name, left, top + 10);
      if (placed.length >= 16) break;
    }
  }

  function draw() {
    requested = null;
    if (!width || !height) return;
    projection.rotate([longitude, -latitude]).scale(radius * zoom).translate([width / 2, height / 2]);
    context.clearRect(0, 0, width, height);
    const dark = frame.dark;
    const sea = context.createRadialGradient(width * .40, height * .32, 0, width / 2, height / 2, radius * zoom * 1.08);
    sea.addColorStop(0, dark ? '#284451' : '#d5e8e9');
    sea.addColorStop(1, dark ? '#14252d' : '#8fb0bb');
    drawGeometry(sphere, sea, dark ? '#65909a' : '#638994');
    drawGeometry(landGeometry, dark ? '#3a4a41' : '#eee5d1', null);
    drawRelief(dark);
    drawGeometry(landGeometry, null, dark ? '#738779' : '#8f8d75', .7);
    drawGeometry(grid, null, dark ? '#bcd8db24' : '#47646828', .6);

    if (frame.borders) frame.areas.forEach((record, index) => {
      const active = selected?.kind === 'area' && selected.index === index;
      const hue = Array.from(record.name).reduce((sum, character) => sum + character.charCodeAt(0), 0) % 360;
      const fill = 'hsla(' + hue + ', 38%, ' + (dark ? 60 : 40) + '%, 0.22)';
      const stroke = 'hsla(' + hue + ', 37%, ' + (dark ? 82 : 31) + '%, 0.75)';
      drawGeometry(record.geometry, active ? (dark ? '#e8bd696b' : '#ffe1a27a') : fill, active ? '#8a4d21' : stroke, active ? 1.65 : .8);
    });
    if (frame.markers && frame.routes.length) {
      context.setLineDash([4, 3]);
      drawGeometry({type:'MultiLineString', coordinates: frame.routes}, null, dark ? '#ecc8ec' : '#79446d', 2);
      context.setLineDash([]);
      if (frame.routeArrows) frame.routes.forEach(line => {
        const end = line.at(-1);
        const previous = line.at(-2);
        if (!pointVisible(end) || !pointVisible(previous)) return;
        const [x, y] = projection(end);
        const [px, py] = projection(previous);
        const angle = Math.atan2(y - py, x - px);
        const tipX = x - Math.cos(angle) * 8;
        const tipY = y - Math.sin(angle) * 8;
        context.beginPath();
        context.moveTo(tipX - Math.cos(angle - .52) * 8, tipY - Math.sin(angle - .52) * 8);
        context.lineTo(tipX, tipY);
        context.lineTo(tipX - Math.cos(angle + .52) * 8, tipY - Math.sin(angle + .52) * 8);
        context.strokeStyle = dark ? '#ecc8ec' : '#79446d';
        context.lineWidth = 2;
        context.stroke();
      });
    }
    frame.places.forEach((place, index) => {
      if (place.visible === false || !pointVisible(place.coordinates)) return;
      const [x, y] = projection(place.coordinates);
      const active = selected?.kind === 'place' && selected.index === index;
      context.beginPath();
      const radius = active ? 6 : 4;
      if (place.archaeological) {
        context.moveTo(x, y - radius - 1);
        context.lineTo(x + radius + 1, y);
        context.lineTo(x, y + radius + 1);
        context.lineTo(x - radius - 1, y);
        context.closePath();
      } else context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = active ? '#f7a84d' : place.archaeological ? '#326c8f' : (dark ? '#f4c784' : '#8b3824');
      context.fill();
      context.strokeStyle = dark ? '#172b32' : '#fff5df';
      context.lineWidth = 1.2;
      context.stroke();
    });
    drawLabels(dark);
    const activePlace = selected?.kind === 'place' ? frame.places[selected.index] : null;
    if (activePlace && activePlace.visible !== false && pointVisible(activePlace.coordinates)) {
      const [x, y] = projection(activePlace.coordinates);
      context.font = 'bold 12px sans-serif';
      context.textAlign = x + context.measureText(activePlace.name).width + 10 > width ? 'right' : 'left';
      const offset = context.textAlign === 'right' ? -9 : 9;
      context.lineWidth = 3;
      context.strokeStyle = dark ? '#152830' : '#fff7e7';
      context.strokeText(activePlace.name, x + offset, y - 7);
      context.fillStyle = dark ? '#fff2dd' : '#252e28';
      context.fillText(activePlace.name, x + offset, y - 7);
    }
  }

  function update() {
    if (requested == null) requested = requestAnimationFrame(draw);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    radius = Math.min(width, height) * .46;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
  }

  function select(x, y) {
    if (Math.hypot(x - width / 2, y - height / 2) > radius * zoom) return;
    let hit = null;
    let closest = 19;
    frame.places.forEach((place, index) => {
      if (place.visible === false || !pointVisible(place.coordinates)) return;
      const [px, py] = projection(place.coordinates);
      const distance = Math.hypot(px - x, py - y);
      if (distance < closest) {
        hit = {kind: 'place', index};
        closest = distance;
      }
    });
    if (!hit && frame.borders) {
      const position = projection.invert([x, y]);
      for (let index = frame.areas.length - 1; index >= 0; index--) {
        if (window.d3.geoContains(frame.areas[index].geometry, position)) {
          hit = {kind: 'area', index};
          break;
        }
      }
    }
    selected = hit;
    window.ReactNativeWebView.postMessage(JSON.stringify({type: 'selection', hit, year: frame.year}));
    update();
  }

  function changeZoom(factor) {
    zoom = Math.min(4.5, Math.max(1, zoom * factor));
    update();
  }

  canvas.addEventListener('pointerdown', event => {
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, {x:event.offsetX, y:event.offsetY, moved:false});
    if (pointers.size === 2) {
      const [a, b] = pointers.values();
      a.moved = b.moved = true;
      pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  canvas.addEventListener('pointermove', event => {
    const current = pointers.get(event.pointerId);
    if (!current) return;
    const x = event.offsetX, y = event.offsetY;
    if (pointers.size === 1) {
      const sensitivity = 85 / (radius * zoom);
      longitude = (longitude + (x - current.x) * sensitivity) % 360;
      latitude = Math.max(-85, Math.min(85, latitude + (y - current.y) * sensitivity));
      if (Math.abs(event.movementX) + Math.abs(event.movementY) > 0 || x !== current.x || y !== current.y) current.moved = true;
    }
    current.x = x;
    current.y = y;
    if (pointers.size === 2) {
      const [a, b] = pointers.values();
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDistance && distance) changeZoom(distance / pinchDistance);
      pinchDistance = distance;
    }
    update();
  });
  canvas.addEventListener('pointerup', event => {
    if (pointers.size === 1 && !pointers.get(event.pointerId)?.moved) select(event.offsetX, event.offsetY);
    pointers.delete(event.pointerId);
    pinchDistance = 0;
  });
  canvas.addEventListener('pointercancel', event => {
    pointers.delete(event.pointerId);
    pinchDistance = 0;
  });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    changeZoom(event.deltaY < 0 ? 1.13 : 1 / 1.13);
  }, {passive:false});
  window.setGlobeFrame = (next, hit) => {
    frame = next;
    selected = hit;
    areaCenters = next.areas.map(record => {
      const center = window.d3.geoCentroid(record.geometry);
      return window.d3.geoContains(record.geometry, center) ? center : null;
    });
    update();
  };
  window.setGlobeSelection = hit => { selected = hit; update(); };
  window.zoomGlobe = changeZoom;
  window.focusGlobe = (lon, lat, scale) => { longitude = -lon; latitude = lat; zoom = scale; update(); };
  window.focusGlobeArea = index => {
    const area = frame.areas[index];
    if (area) {
      const [lon, lat] = window.d3.geoCentroid(area.geometry);
      if (Number.isFinite(lon) && Number.isFinite(lat)) window.focusGlobe(lon, lat, 2.4);
    }
  };
  window.addEventListener('resize', resize);
  resize();
  window.ReactNativeWebView.postMessage(JSON.stringify({type: 'ready'}));
})`;

export const globeDocument = `<!doctype html>
<html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<style>html,body,canvas{width:100%;height:100%;margin:0;overflow:hidden}canvas{display:block;touch-action:none}</style>
</head><body><canvas></canvas><script>${projectionScript}
${globeProgram}(${JSON.stringify(land)},${JSON.stringify(terrainImage)});
</script></body></html>`;
