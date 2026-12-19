/* TEM real map: MapLibre + OpenFreeMap (OpenStreetMap data), styled in TEM colours */
const entrance = [109.188659, 12.237706];
const turnAt = [109.19032, 12.237682];
const detail = { center: [109.18927, 12.23812], zoom: 16.95, pitch: 40, bearing: 10 };
window.TEM_GEO = {
  tem: entrance,
  tower: [109.19692, 12.24056],
  langNgon: [109.18950, 12.23617],
  // Tháp Trầm Hương -> Trần Phú -> Nguyễn Thị Minh Khai -> Mê Linh -> Ngô Đức Kế -> Định Cư (real OSM geometry)
  route: [[109.19692, 12.24056], [109.19658, 12.23972], [109.19669, 12.23874], [109.19283, 12.23842], [109.19236, 12.23835],
    [109.19220, 12.23832], [109.19143, 12.23801], [109.19098, 12.23787], turnAt,
    [109.189784, 12.238160], [109.18899, 12.23884], [109.188271, 12.238049], entrance]
};

window.TEM_mapStyle = function (dark) {
  const C = dark
    ? { bg: '#17382B', water: '#0f2a20', park: '#1d4434', bld: '#21493a', road: '#2c5a47', major: '#3a6b55', casing: '#123026', label: '#F2E6C2', halo: '#17382B', wlabel: '#5CC8B0' }
    : { bg: '#F1E6CF', water: '#A9D3C6', park: '#DCE2C2', bld: '#E6D5B5', road: '#FFFAF0', major: '#FFFFFF', casing: '#E2CFAE', label: '#6E4A33', halo: '#F8F0DE', wlabel: '#3E7F70' };
  const font = ['Noto Sans Regular'], bold = ['Noto Sans Bold'];
  const minor = ['in', ['get', 'class'], ['literal', ['minor', 'service', 'track', 'path']]];
  const majorF = ['in', ['get', 'class'], ['literal', ['primary', 'secondary', 'tertiary', 'trunk', 'motorway']]];
  return {
    version: 8,
    sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': C.bg } },
      { id: 'park', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['grass', 'wood']]], paint: { 'fill-color': C.park } },
      { id: 'park2', type: 'fill', source: 'omt', 'source-layer': 'park', paint: { 'fill-color': C.park } },
      { id: 'sand', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['==', ['get', 'class'], 'sand'], paint: { 'fill-color': dark ? '#24503f' : '#EBD9B4' } },
      { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': C.water } },
      { id: 'road-minor-case', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: minor, paint: { 'line-color': C.casing, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 14, 2, 18, 16] } },
      { id: 'road-major-case', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: majorF, paint: { 'line-color': C.casing, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 12, 3, 18, 30] } },
      { id: 'road-minor', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: minor, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': C.road, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 14, 1, 18, 13] } },
      { id: 'road-major', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: majorF, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': C.major, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 12, 2, 18, 26] } },
      { id: 'bld', type: 'fill-extrusion', source: 'omt', 'source-layer': 'building', minzoom: 14,
        paint: { 'fill-extrusion-color': C.bld, 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .85 } },
      { id: 'water-name', type: 'symbol', source: 'omt', 'source-layer': 'water_name', layout: { 'text-field': ['coalesce', ['get', 'name:vi'], ['get', 'name']], 'text-font': font, 'text-size': 13, 'text-letter-spacing': .3 }, paint: { 'text-color': C.wlabel } },
      { id: 'road-name', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 14,
        filter: ['!', ['in', 'Hẻm', ['coalesce', ['get', 'name'], '']]],
        layout: { 'symbol-placement': 'line', 'text-field': ['get', 'name'], 'text-font': font, 'text-size': ['interpolate', ['linear'], ['zoom'], 14, 10, 18, 14], 'text-max-angle': 30, 'text-padding': 8 },
        paint: { 'text-color': C.label, 'text-halo-color': C.halo, 'text-halo-width': 1.6 } }
    ]
  };
};

/* Interactive map in the "Find us" block */
window.TEM_initMap = function (el) {
  if (!el || !window.maplibregl) return;
  const G = window.TEM_GEO;
  const map = new maplibregl.Map({
    container: el, style: TEM_mapStyle(false), bounds: [[109.1880, 12.2370], [109.1972, 12.2408]], fitBoundsOptions: { padding: { top: 125, bottom: 115, left: 64, right: 78 } }, pitch: 40, bearing: -14,
    attributionControl: { compact: true, customAttribution: '© OpenStreetMap · OpenFreeMap' },
    dragRotate: false, pitchWithRotate: false, fadeDuration: 0, maxBounds: [[109.170, 12.222], [109.215, 12.255]]
  });
  map.touchZoomRotate.disableRotation();
  // fallback: if map tiles are blocked (some in-app previews), show a pre-rendered map
  const fallback = () => { if (el.classList.contains('tmap--static')) return; el.classList.add('tmap--static'); const bx = el.closest('.mapx'); bx && bx.classList.add('is-static');
    const img = new Image(); img.src = 'assets/route/map-visit.jpg'; img.alt = 'TEM, 56 Định Cư'; img.className = 'tmap__static'; el.appendChild(img); };
  let tilesOk = false;
  map.on('sourcedata', e => { if (e.sourceId === 'omt' && e.tile) tilesOk = true; });
  map.on('idle', () => { tilesOk = true; });
  setTimeout(() => { if (!tilesOk) fallback(); }, 12000);
  const mk = (cls, html, ll, anchor) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return new maplibregl.Marker({ element: d, anchor: anchor || 'bottom' }).setLngLat(ll).addTo(map); };
  map.on('load', () => {
    const at = el.querySelector('.maplibregl-ctrl-attrib'); at && at.classList.remove('maplibregl-compact-show');
    const full = G.route;
    map.addSource('route', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: full.slice(0, 2) } } });
    map.addLayer({ id: 'route-glow', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#C68B52', 'line-width': 14, 'line-opacity': .22, 'line-blur': 6 } });
    map.addLayer({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#C68B52', 'line-width': 6 } });
    map.addSource('dinhcu', { type: 'geojson', data: { type: 'Feature', properties: { n: 'Đ. Định Cư' }, geometry: { type: 'LineString', coordinates: [[109.18749, 12.23873], [109.18872, 12.23766]] } } });
    map.addLayer({ id: 'dinhcu-glow', type: 'line', source: 'dinhcu', layout: { 'line-cap': 'round' }, paint: { 'line-color': '#17382B', 'line-width': ['interpolate', ['linear'], ['zoom'], 15, 6, 18, 26], 'line-opacity': .18 } }, 'route-glow');
    map.addLayer({ id: 'dinhcu-name', type: 'symbol', source: 'dinhcu', minzoom: 16.5, layout: { 'symbol-placement': 'line-center', 'text-field': ['get', 'n'], 'text-font': ['Noto Sans Bold'], 'text-size': 15, 'text-letter-spacing': .12, 'text-offset': [0, -1.3] }, paint: { 'text-color': '#17382B', 'text-halo-color': '#FFFAF0', 'text-halo-width': 2.5 } });
    const vi = (document.documentElement.lang || 'vi').startsWith('vi');
    const turn = mk('tmk tmk--turn', `<span>${vi ? 'Rẽ phải vào Mê Linh' : 'Turn right onto Mê Linh'}</span>`, turnAt, 'top');
    turn.setOffset([0, 18]);
    const elbow = full[full.indexOf(turnAt) + 1];
    const arrow = mk('tmk tmk--direction', '<svg viewBox="0 0 24 24"><path d="M6 4L17 12L6 20" fill="none" stroke="#17382B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>', [(turnAt[0]+elbow[0])/2,(turnAt[1]+elbow[1])/2], 'center');
    const syncLabels = () => {
      el.classList.toggle('at-door', map.getZoom() >= 16.9);
      const pos = map.project(turnAt), next = map.project(elbow);
      arrow.getElement().firstChild.style.transform = 'rotate(' + Math.atan2(next.y-pos.y, next.x-pos.x) + 'rad)';
      turn.getElement().style.visibility = pos.x < 0 || pos.x > el.clientWidth || pos.y < 0 || pos.y > el.clientHeight ? 'hidden' : '';
      turn.setOffset([Math.min(el.clientWidth - 166, Math.max(100, pos.x)) - pos.x, 18]);
    };
    map.on('move', syncLabels); syncLabels();
    turn.getElement().classList.add('is-off');
    mk('tmk tmk--tem', '<span class="tmk__ph"><img src="assets/route/tem-sign.jpg" alt=""><em>' + (vi ? 'Biển hiệu TEM' : 'TEM sign') + '</em></span><span class="tmk__badge"><img src="assets/tem-art-cream.svg?v=12191437" alt="TEM"></span><b>56 Định Cư</b><i></i>', G.tem).setOffset([0, 7]);
    mk('tmk tmk--lm', '<span>Tháp Trầm Hương</span>', G.tower, 'top');
    mk('tmk tmk--lm', '<span>Làng Ngon</span>', G.langNgon, 'top');
    // densify the route, then draw it in when the map is visible
    const pts = []; for (let i = 0; i < full.length - 1; i++) { const [a, b] = [full[i], full[i + 1]]; const n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .00005)); for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
    pts.push(full[full.length - 1]);
    const dot = mk('tmk tmk--bike', '<svg viewBox="0 0 48 48"><circle cx="13" cy="33" r="6"/><circle cx="36" cy="33" r="6"/><path d="M13 33h12l5-11h6M30 22l-4-8h-6M36 33l-4-11"/></svg>', pts[0], 'center');
    let played = false;
    const play = () => {
      if (played) return; played = true;
      const t0 = performance.now(), D = 3600;
      const step = (t) => {
        const p = window.__mapStop ? 1 : Math.min(1, (t - t0) / D), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const k = Math.max(2, Math.round(e * pts.length));
        map.getSource('route').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: pts.slice(0, k) } });
        dot.setLngLat(pts[k - 1]);
        if (p < 1) requestAnimationFrame(step); else { el.classList.add('is-done'); dot.getElement().classList.add('is-park'); setTimeout(() => dot.remove(), 700); if (window.__mapStop) { turn.getElement().classList.remove('is-off'); } else setTimeout(() => { if (window.__mapStop) { turn.getElement().classList.remove('is-off'); return; } map.flyTo({ ...detail, duration: 3000, essential: true }); setTimeout(() => { turn.getElement().classList.remove('is-off'); }, 2200); }, 700); }
      };
      requestAnimationFrame(step);
    };
    const loop = () => { let i = 0; const go = () => { i = (i + 1) % pts.length; dot.setLngLat(pts[i]); setTimeout(() => requestAnimationFrame(go), i === pts.length - 1 ? 1200 : 28); }; go(); };
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { play(); o.disconnect(); } }), { threshold: .45 }).observe(el);
  });
  const routeView = () => map.fitBounds([[109.1880, 12.2370], [109.1972, 12.2408]], { padding: { top: 125, bottom: 115, left: 64, right: 78 }, pitch: 40, bearing: -14, duration: 1400 });
  const home = () => map.flyTo({ ...detail, duration: 1600 });
  const stopIntro = () => { window.__mapStop = true; };
  ['mousedown', 'touchstart', 'wheel'].forEach(ev => el.addEventListener(ev, stopIntro, { passive: true }));
  const root = el.closest('.mapx') || document;
  root.querySelectorAll('.mapx__ctl button, .mapx__chip').forEach(b => b.addEventListener('click', () => { stopIntro(); map.stop(); }, true));
  root.querySelectorAll('.js-zin').forEach(b => b.onclick = () => map.zoomIn({ duration: 400 }));
  root.querySelectorAll('.js-zout').forEach(b => b.onclick = () => map.zoomOut({ duration: 400 }));
  root.querySelectorAll('.js-zroute').forEach(b => b.onclick = routeView);
  root.querySelectorAll('.js-zhome').forEach(b => b.onclick = home);
  return map;
};

/* Full-screen live map: opens on demand */
(() => {
  const box = document.getElementById('mapx'), el = document.getElementById('temMap'); if (!box || !el) return;
  let loaded = false;
  const load = () => { if (loaded) return; loaded = true;
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/maplibre-gl.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'vendor/maplibre-gl.js'; s.onload = () => { window.TEM_map = TEM_initMap(el); }; document.head.appendChild(s); };
  const open = () => { box.classList.add('is-open'); box.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('mapx-on');
    window.lenis && window.lenis.stop && window.lenis.stop(); load(); setTimeout(() => window.TEM_map && window.TEM_map.resize(), 450);
    box.classList.remove('hint-off'); clearTimeout(box._h); box._h = setTimeout(() => box.classList.add('hint-off'), 5000); };
  const close = () => { box.classList.remove('is-open'); box.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('mapx-on'); window.lenis && window.lenis.start && window.lenis.start(); };
  document.querySelectorAll('.js-mapx').forEach(b => b.addEventListener('click', open));
  box.querySelector('.js-mapx-close').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  // warm up the library when the guest reaches the route block
  const sec = document.getElementById('letter');
  sec && new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = 'vendor/maplibre-gl.js'; document.head.appendChild(l); o.disconnect(); } })).observe(sec);
})();
