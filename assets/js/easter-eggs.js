/*
 * jnan.co easter eggs. Type a magic word anywhere on the page (not in a text box).
 *
 * Semiconductors:  chip, wafer, litho, etch, yield, moore, fab, nano, sand
 * Home Assistant:  hass, homeassistant, lights, esphome, zigbee, mqtt, mmwave, automation
 * 3D printing:     print, gcode, spaghetti, pla, petg
 * Electronics:     solder, smoke, pcb, led, resistor, ohm, esp32, arduino, raspi
 * Homelab:         homelab, dns, sudo, proxmox, backup
 * Also: "eggs" for a hint, and the Konami code.
 *
 * Everything runs in one fixed, click-through layer and cleans itself up.
 * prefers-reduced-motion keeps the messages and drops the motion.
 */
(function () {
  if (window.__jnanEasterEggs) return;
  window.__jnanEasterEggs = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  var layer;

  function ensureLayer() {
    if (layer && document.body.contains(layer)) return layer;
    layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden';
    document.body.appendChild(layer);
    return layer;
  }

  var css = document.createElement('style');
  css.textContent =
    '@keyframes je-fall{to{transform:translateY(115vh) rotate(var(--r))}}' +
    '@keyframes je-pop{0%{opacity:0;transform:translate(-50%,10px)}12%,85%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}' +
    '@keyframes je-fade{0%{opacity:0}15%,80%{opacity:1}100%{opacity:0}}' +
    '@keyframes je-trace{to{stroke-dashoffset:0}}' +
    '@keyframes je-wafer{0%{opacity:0;transform:scale(.3) rotate(0deg)}18%{opacity:1;transform:scale(1) rotate(calc(var(--r) * .2))}70%{opacity:1}100%{opacity:0;transform:scale(.45) rotate(var(--r))}}' +
    '@keyframes je-burst{0%{opacity:0;transform:scale(.3)}20%{opacity:1;transform:scale(1.08)}30%,80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}' +
    '@keyframes je-flash{0%{opacity:0;transform:scale(.2)}30%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(2.2)}}' +
    '@keyframes je-expose{0%{opacity:0}25%{opacity:1}100%{opacity:.5}}' +
    '@keyframes je-pulse{0%,100%{opacity:.65;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}' +
    '@keyframes je-slide-l{0%{opacity:0;transform:translate(-24px,-50%)}12%,85%{opacity:1;transform:translate(0,-50%)}100%{opacity:0;transform:translate(-24px,-50%)}}' +
    '@keyframes je-slide-r{0%{opacity:0;transform:translate(24px,-50%)}12%,85%{opacity:1;transform:translate(0,-50%)}100%{opacity:0;transform:translate(24px,-50%)}}' +
    '@keyframes je-lights{0%{opacity:0}12%,52%{opacity:.86}55%{opacity:.25}58%{opacity:.7}62%{opacity:.1}65%{opacity:.45}72%,100%{opacity:0}}' +
    '@keyframes je-fly{from{transform:translateX(0)}to{transform:translateX(calc(-100vw - 100%))}}' +
    '@keyframes je-rise{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:.75}100%{opacity:0;transform:translateY(-38vh) scale(2.4)}}' +
    '@keyframes je-blink{0%,100%{opacity:.15}50%{opacity:1}}' +
    '@keyframes je-ring{0%{opacity:.9;transform:scale(.05)}100%{opacity:0;transform:scale(1)}}' +
    '@keyframes je-bar{from{width:0}to{width:100%}}' +
    '@keyframes je-layer{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:scaleX(1)}}' +
    '@keyframes je-nozzle{0%,100%{transform:translateX(0)}50%{transform:translateX(150px)}}' +
    '@keyframes je-type{from{opacity:0}to{opacity:1}}';
  document.head.appendChild(css);

  // ---------------------------------------------------------------- helpers
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  // Remove only what exists now, so an earlier effect's timer never cuts a newer one short.
  function clear(ms) {
    var nodes = Array.prototype.slice.call(ensureLayer().children);
    setTimeout(function () { nodes.forEach(function (n) { n.remove(); }); }, ms);
  }

  // Bottom offset for the toast: sit above the floating JDNayak.com promo card when it would overlap.
  function toastBottom() {
    var promo = document.getElementById('jd-promo');
    if (!promo || promo.hidden) return 32;
    var r = promo.getBoundingClientRect(), half = Math.min(innerWidth * 0.45, 320);
    var overlaps = r.width && r.left < innerWidth / 2 + half && r.right > innerWidth / 2 - half;
    return overlaps ? Math.max(32, innerHeight - r.top + 12) : 32;
  }

  // Vertical space left for side panels: below the header, above the toast.
  function stage() {
    var top = 64, bottom = innerHeight - toastBottom() - 64;
    return { mid: Math.round((top + bottom) / 2), h: Math.max(200, bottom - top) };
  }

  var lastToast;
  function toast(msg) {
    if (lastToast) lastToast.remove();
    var t = lastToast = document.createElement('div');
    t.textContent = msg;
    t.style.cssText =
      'position:fixed;left:50%;bottom:' + toastBottom() + 'px;transform:translateX(-50%);width:max-content;max-width:min(90vw,640px);box-sizing:border-box;padding:10px 18px;border-radius:20px;' +
      'background:rgba(15,23,42,.94);color:#e2e8f0;font:500 14px/1.4 ' + MONO + ';text-align:center;' +
      'box-shadow:0 8px 30px rgba(0,0,0,.35);z-index:2147483001;pointer-events:none;animation:je-pop 3.4s ease both';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3500);
  }

  function add(html, style) {
    var d = document.createElement('div');
    d.innerHTML = html;
    d.style.cssText = style;
    ensureLayer().appendChild(d);
    return d;
  }

  // Things falling from the top of the screen.
  function rain(count, html, ms) {
    if (reduce) return;
    for (var i = 0; i < count; i++) {
      add(html(), 'position:absolute;top:-80px;left:' + rnd(0, 100) + 'vw;--r:' + rnd(-540, 540) + 'deg;' +
        'animation:je-fall ' + rnd(2.2, 4.2) + 's ' + rnd(0, 1.4) + 's cubic-bezier(.4,0,.8,.6) forwards');
    }
    clear(ms || 7000);
  }

  // Small things popping up at scattered spots, avoiding the centre of the screen.
  function scatter(count, size, html, anim, dur) {
    var cols = innerWidth < 640 ? 3 : 5, rows = innerWidth < 640 ? 4 : 3, cells = [];
    for (var r = 0; r < rows; r++) for (var q = 0; q < cols; q++) {
      if (r === Math.floor(rows / 2) && q === Math.floor(cols / 2)) continue;
      cells.push([q, r]);
    }
    cells.sort(function () { return Math.random() - 0.5; });
    var n = Math.min(cells.length, innerWidth < 640 ? Math.ceil(count / 2) : count);
    var cw = innerWidth / cols, ch = innerHeight / rows;
    for (var k = 0; k < n; k++) {
      var s = Math.round(rnd(size[0], size[1]));
      add(html(k), 'position:absolute;width:' + s + 'px;height:' + s + 'px;opacity:0;' +
        'left:' + (cells[k][0] * cw + rnd(0, Math.max(0, cw - s))) + 'px;top:' + (cells[k][1] * ch + rnd(0, Math.max(0, ch - s))) + 'px;' +
        '--r:' + (Math.random() < 0.5 ? -1 : 1) * Math.round(rnd(360, 900)) + 'deg;' +
        'animation:' + (reduce ? 'je-fade' : anim) + ' ' + rnd(dur * 0.8, dur * 1.2).toFixed(2) + 's ' + rnd(0, 0.6).toFixed(2) + 's ease-in-out forwards');
    }
    clear((dur * 1.2 + 0.8) * 1000);
  }

  // A dark card that slides in from the left or right edge, vertically centred.
  function panel(side, width, html, secs) {
    var edge = side === 'left' ? 'left' : 'right';
    add(html, 'position:absolute;' + edge + ':max(12px,3vw);top:' + stage().mid + 'px;width:min(' + width + 'px,72vw);transform:translateY(-50%);' +
      'border-radius:18px;background:#030620;border:1px solid rgba(148,163,184,.3);box-shadow:0 20px 60px rgba(0,0,0,.4);' +
      'color:#e2e8f0;font:500 13px/1.55 ' + MONO + ';overflow:hidden;opacity:0;' +
      'animation:' + (reduce ? 'je-fade' : side === 'left' ? 'je-slide-l' : 'je-slide-r') + ' ' + secs + 's ease both');
    clear(secs * 1000 + 200);
  }

  // ---------------------------------------------------------------- artwork
  function chipSvg(size, color) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="1.6" stroke-linecap="round">' +
      '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="' + color + '" fill-opacity=".18"/><circle cx="9" cy="9" r=".9" fill="' + color + '"/>' +
      '<path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/></svg>';
  }

  function waferSvg() {
    var n = 9, sz = 120, c = sz / 2, cell = 12, dies = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var cx = x * cell - (n * cell) / 2 + c + cell / 2, cy = y * cell - (n * cell) / 2 + c + cell / 2;
      var dx = cx - c, dy = cy - c;
      if (Math.sqrt(dx * dx + dy * dy) < c - 9) {
        var hue = 200 + Math.round(((x + y) / (2 * n)) * 90);
        dies += '<rect x="' + (cx - 5) + '" y="' + (cy - 5) + '" width="10" height="10" rx="1" fill="' +
          (Math.random() < 0.06 ? '#f87171' : 'hsl(' + hue + ',70%,60%)') + '" fill-opacity=".85"/>';
      }
    }
    return '<svg viewBox="0 0 ' + sz + ' ' + sz + '" width="100%" height="100%">' +
      '<circle cx="' + c + '" cy="' + c + '" r="' + (c - 1.5) + '" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M' + (c - 7) + ' ' + (sz - 2) + ' a7 7 0 0 1 14 0z" fill="#475569"/>' + dies + '</svg>';
  }

  // EUV scanner: tin-plasma source, two mirrors, beam onto a wafer, then step-and-scan exposure.
  function euvSvg() {
    var still = reduce, box = 'transform-box:fill-box;transform-origin:center;';
    var dies = '', fields = '', R = 104, cell = 16, steps = [];
    for (var y = -6; y < 6; y++) for (var x = -6; x < 6; x++) {
      var cx = x * cell + cell / 2, cy = y * cell + cell / 2;
      if (Math.sqrt(cx * cx + cy * cy) < R - 12) dies += '<rect x="' + (cx - 7) + '" y="' + (cy - 7) + '" width="14" height="14" rx="1.5" fill="#64748b" fill-opacity=".55"/>';
    }
    for (var fy = -3; fy <= 2; fy++) {
      var row = [];
      for (var fx = -3; fx <= 2; fx++) {
        var mx = fx * 32 + 16, my = fy * 32 + 16;
        if (Math.sqrt(mx * mx + my * my) < R - 14) row.push([fx * 32 + 1, fy * 32 + 1]);
      }
      if ((fy + 3) % 2) row.reverse();
      steps = steps.concat(row);
    }
    for (var s = 0; s < steps.length; s++) {
      fields += '<rect x="' + steps[s][0] + '" y="' + steps[s][1] + '" width="30" height="30" rx="2" fill="url(#je-euvf)"' +
        (still ? ' opacity=".5"' : ' opacity="0" style="animation:je-expose .6s ' + (1.5 + s * 0.1).toFixed(2) + 's ease-out forwards"') + '/>';
    }
    var beam = 'd="M60 78 L236 112 L66 232 L150 372" fill="none" stroke-linejoin="round" stroke-dasharray="560"' +
      (still ? '' : ' stroke-dashoffset="560" style="animation:je-trace .9s .35s ease-in forwards"');
    return '<svg viewBox="0 0 300 470" width="100%" style="display:block">' +
      '<defs>' +
      '<linearGradient id="je-euvb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0abfc"/><stop offset="1" stop-color="#a855f7"/></linearGradient>' +
      '<radialGradient id="je-euvg"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#f0abfc"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="je-euvf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e879f9"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>' +
      '<linearGradient id="je-mir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#475569"/><stop offset=".5" stop-color="#e2e8f0"/><stop offset="1" stop-color="#475569"/></linearGradient>' +
      '<filter id="je-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '</defs>' +
      '<text x="24" y="34" fill="#c4b5fd" font-family="' + MONO + '" font-size="12" letter-spacing="1">EUV · 13.5 nm</text>' +
      '<circle cx="60" cy="78" r="30" fill="url(#je-euvg)"' + (still ? '' : ' style="' + box + 'animation:je-pulse .5s ease-in-out 6"') + '/>' +
      '<circle cx="60" cy="78" r="4" fill="#fff"/>' +
      '<rect x="208" y="104" width="62" height="9" rx="4.5" fill="url(#je-mir)" transform="rotate(-8 239 108)"/>' +
      '<rect x="34" y="226" width="62" height="9" rx="4.5" fill="url(#je-mir)" transform="rotate(14 65 230)"/>' +
      '<path ' + beam + ' stroke="#c084fc" stroke-width="16" opacity=".45" filter="url(#je-blur)"/>' +
      '<path ' + beam + ' stroke="url(#je-euvb)" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="150" cy="402" rx="128" ry="40" fill="#1e293b"/>' +
      '<g transform="translate(150 390) scale(1 .32)"><circle r="' + R + '" fill="#cbd5e1" stroke="#94a3b8" stroke-width="4"/>' + dies + fields + '</g>' +
      '<ellipse cx="150" cy="376" rx="34" ry="16" fill="url(#je-euvg)" opacity="0"' + (still ? '' : ' style="' + box + 'animation:je-flash .9s 1.25s ease-out forwards"') + '/>' +
      '<text x="150" y="458" text-anchor="middle" fill="#94a3b8" font-family="' + MONO + '" font-size="11">step · scan · repeat</text>' +
      '</svg>';
  }

  function houseSvg(color) {
    return '<svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M6 22 24 7l18 15v19H6z" fill="' + color + '" fill-opacity=".16"/>' +
      '<circle cx="24" cy="26" r="3.2" fill="' + color + '"/><path d="M24 29.2V41M24 33l-6-4M24 35l6-4"/>' +
      '<circle cx="17" cy="28" r="2" fill="' + color + '"/><circle cx="31" cy="30" r="2" fill="' + color + '"/></svg>';
  }

  function resistorSvg() {
    var bands = pick([['#7c3f00', '#111827', '#dc2626'], ['#facc15', '#a855f7', '#dc2626'], ['#dc2626', '#dc2626', '#f97316'], ['#7c3f00', '#111827', '#f97316']]);
    return '<svg width="64" height="20" viewBox="0 0 64 20"><path d="M0 10h14M50 10h14" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="14" y="3" width="36" height="14" rx="6" fill="#e7c9a0"/>' +
      '<rect x="20" y="3" width="4" height="14" fill="' + bands[0] + '"/><rect x="27" y="3" width="4" height="14" fill="' + bands[1] + '"/>' +
      '<rect x="34" y="3" width="4" height="14" fill="' + bands[2] + '"/><rect x="42" y="3" width="3" height="14" fill="#d4a017"/></svg>';
  }

  // ---------------------------------------------------------------- effects
  function chipRain() {
    var colors = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#f472b6'];
    rain(46, function () { return chipSvg(Math.round(rnd(22, 44)), pick(colors)); });
  }

  function traces(color, count) {
    var w = innerWidth, h = innerHeight, paths = '';
    for (var i = 0; i < count; i++) {
      var x = rnd(0, w), y = rnd(0, h), d = 'M' + x + ' ' + y;
      paths += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="none" stroke-width="2"/>';
      for (var k = 0; k < 6; k++) {
        if (k % 2) y += rnd(-160, 160); else x += rnd(-220, 220);
        d += ' L' + x + ' ' + y;
      }
      paths += '<path d="' + d + '" pathLength="1" stroke-dasharray="1" stroke-dashoffset="' + (reduce ? 0 : 1) + '" style="animation:je-trace 1.6s ' + (i * 0.08) + 's ease forwards"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + color + '"/>';
    }
    add('<svg width="100%" height="100%" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8">' + paths + '</svg>',
      'position:absolute;inset:0;animation:je-fade 4s ease both');
    clear(4200);
  }

  function leds(count) {
    var colors = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b', '#e879f9', '#22d3ee'];
    for (var i = 0; i < count; i++) {
      var c = pick(colors), s = Math.round(rnd(8, 16));
      add('', 'position:absolute;left:' + rnd(2, 98) + 'vw;top:' + rnd(4, 92) + 'vh;width:' + s + 'px;height:' + s + 'px;border-radius:50%;' +
        'background:' + c + ';box-shadow:0 0 ' + s * 1.6 + 'px ' + s * 0.5 + 'px ' + c + ';opacity:0;' +
        'animation:' + (reduce ? 'je-fade 3.6s' : 'je-blink ' + rnd(0.35, 0.9).toFixed(2) + 's ' + rnd(0, 0.5).toFixed(2) + 's ease-in-out 5'));
    }
    clear(4200);
  }

  function puffs(count, big) {
    if (reduce) return;
    for (var i = 0; i < count; i++) {
      var s = Math.round(rnd(big ? 50 : 26, big ? 120 : 60));
      add('', 'position:absolute;left:' + rnd(5, 95) + 'vw;top:' + rnd(55, 95) + 'vh;width:' + s + 'px;height:' + s + 'px;border-radius:50%;' +
        'background:radial-gradient(circle,rgba(71,85,105,.85),rgba(100,116,139,.45) 45%,rgba(148,163,184,0) 72%);filter:blur(1.5px);opacity:0;' +
        'animation:je-rise ' + rnd(2.2, 3.4).toFixed(2) + 's ' + rnd(0, 1).toFixed(2) + 's ease-out forwards');
    }
    clear(4800);
  }

  function mesh() {
    var w = innerWidth, h = innerHeight, n = innerWidth < 640 ? 9 : 15, pts = [], svg = '';
    for (var i = 0; i < n; i++) pts.push([rnd(40, w - 40), rnd(60, h - 60)]);
    var e = 0;
    for (var a = 0; a < n; a++) {
      var near = pts.map(function (p, b) { return [Math.hypot(p[0] - pts[a][0], p[1] - pts[a][1]), b]; })
        .sort(function (x, y) { return x[0] - y[0]; }).slice(1, 3);
      for (var k = 0; k < near.length; k++) {
        var b = near[k][1];
        if (b < a) continue;
        svg += '<line x1="' + pts[a][0] + '" y1="' + pts[a][1] + '" x2="' + pts[b][0] + '" y2="' + pts[b][1] + '" pathLength="1" stroke-dasharray="1" stroke-dashoffset="' + (reduce ? 0 : 1) + '" style="animation:je-trace .7s ' + (0.3 + e++ * 0.06).toFixed(2) + 's ease forwards"/>';
      }
    }
    for (var j = 0; j < n; j++) {
      var coord = j === 0 ? 9 : 6;
      svg += '<circle cx="' + pts[j][0] + '" cy="' + pts[j][1] + '" r="' + coord + '" fill="' + (j === 0 ? '#f59e0b' : '#fbbf24') + '" stroke="#78350f" stroke-width="1.5"/>';
    }
    add('<svg width="100%" height="100%" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" opacity=".85">' + svg + '</svg>',
      'position:absolute;inset:0;animation:je-fade 4.4s ease both');
    clear(4600);
  }

  function mqttBursts() {
    var msgs = ['home/kitchen/temperature 22.4', 'zigbee2mqtt/front_door {"contact":false}', 'esphome/desk/co2 612',
      'home/garden/soil_moisture 41', 'homeassistant/status online', 'esphome/printer/state printing',
      'home/livingroom/presence on', 'tele/plug_3/SENSOR {"power":4.2}'];
    var n = reduce ? 3 : 9;
    for (var i = 0; i < n; i++) {
      add('<span>' + msgs[i % msgs.length] + '</span>',
        'position:absolute;left:100vw;top:' + rnd(8, 82) + 'vh;white-space:nowrap;padding:6px 12px;border-radius:9999px;' +
        'background:rgba(8,47,73,.92);color:#7dd3fc;border:1px solid #0ea5e9;font:500 13px/1 ' + MONO + ';' +
        (reduce ? 'left:' + rnd(5, 50) + 'vw;animation:je-fade 3.6s ease both' : 'animation:je-fly ' + rnd(3, 4.6).toFixed(2) + 's ' + (i * 0.35).toFixed(2) + 's linear forwards'));
    }
    clear(7600);
  }

  function radar() {
    for (var i = 0; i < 5; i++) {
      add('', 'position:absolute;left:-60vmax;bottom:-60vmax;width:120vmax;height:120vmax;border-radius:50%;' +
        'border:6px solid rgba(6,182,212,.9);background:radial-gradient(circle,transparent 62%,rgba(34,211,238,.18) 70%,transparent 72%);box-shadow:0 0 30px rgba(6,182,212,.45),0 0 30px rgba(6,182,212,.45) inset;opacity:0;' +
        'animation:' + (reduce ? 'je-fade 3s' : 'je-ring 2.4s ' + (i * 0.45) + 's ease-out forwards'));
    }
    clear(4800);
  }

  function lightsOut() {
    add('', 'position:absolute;inset:0;background:#020617;opacity:0;animation:je-lights ' + (reduce ? '2.4s' : '3.6s') + ' ease both');
    clear(3800);
  }

  function otaPanel() {
    panel('right', 300,
      '<div style="padding:18px 20px">' +
      '<div style="color:#38bdf8;font-weight:700">ESPHome · living-room-sensor</div>' +
      '<div style="color:#94a3b8;margin:6px 0 12px">Uploading over the air…</div>' +
      '<div style="height:10px;border-radius:6px;background:#1e293b;overflow:hidden"><div style="height:100%;width:' + (reduce ? '100%' : '0') + ';background:linear-gradient(90deg,#0ea5e9,#22c55e);' +
      (reduce ? '' : 'animation:je-bar 2.4s .4s ease-in-out forwards') + '"></div></div>' +
      '<div style="margin-top:12px;color:#86efac;opacity:0;animation:je-type .3s ' + (reduce ? '0s' : '2.9s') + ' forwards">OTA successful. Rebooting…</div>' +
      '</div>', 4.8);
  }

  function printerPanel() {
    var layers = '', n = 14, colors = ['#f97316', '#fb923c'];
    for (var i = 0; i < n; i++) {
      var w = 120 - Math.abs(i - 6) * 4;
      layers += '<div style="position:absolute;left:' + (90 - w / 2 + 60) + 'px;bottom:' + (28 + i * 7) + 'px;width:' + w + 'px;height:6px;border-radius:2px;background:' + colors[i % 2] + ';' +
        'transform-origin:left;opacity:' + (reduce ? 1 : 0) + ';' + (reduce ? '' : 'animation:je-layer .22s ' + (0.4 + i * 0.22).toFixed(2) + 's linear forwards') + '"></div>';
    }
    panel('right', 300,
      '<div style="position:relative;height:250px">' +
      '<div style="position:absolute;left:18px;top:14px;color:#fdba74;font-weight:700">Printing… layer 1 of 412</div>' +
      '<div style="position:absolute;left:24px;right:24px;top:52px;height:6px;border-radius:3px;background:#475569"></div>' +
      '<div style="position:absolute;left:50px;top:44px;width:40px;height:30px;' + (reduce ? '' : 'animation:je-nozzle 1.1s ease-in-out infinite') + '">' +
      '<div style="width:40px;height:20px;border-radius:4px;background:#94a3b8"></div>' +
      '<div style="width:0;height:0;margin:0 auto;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid #cbd5e1"></div></div>' +
      layers +
      '<div style="position:absolute;left:24px;right:24px;bottom:18px;height:10px;border-radius:3px;background:#334155"></div>' +
      '</div>', 4.9);
  }

  function gcodePanel() {
    var lines = ['G28 ; home all axes', 'G29 ; probe the bed', 'M104 S210 ; nozzle to 210 °C', 'M140 S60 ; bed to 60 °C',
      'M109 S210 ; wait…', 'G1 Z0.2 F3000', 'G1 X60 Y20 E9 F1500', 'G1 X120 Y20 E18', 'G1 X120 Y80 E27', ';LAYER:1'];
    var html = '<div style="padding:16px 18px"><div style="color:#4ade80;font-weight:700;margin-bottom:8px">printer.gcode</div>';
    for (var i = 0; i < lines.length; i++) {
      html += '<div style="opacity:' + (reduce ? 1 : 0) + ';' + (reduce ? '' : 'animation:je-type .1s ' + (0.4 + i * 0.3).toFixed(2) + 's forwards') + '">' +
        '<span style="color:#64748b">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>  ' + lines[i].replace(/(;.*)$/, '<span style="color:#64748b">$1</span>') + '</div>';
    }
    panel('left', 320, html + '</div>', 5.2);
  }

  function rackPanel() {
    var units = '';
    for (var u = 0; u < 6; u++) {
      var dots = '';
      for (var d = 0; d < 6; d++) {
        var c = pick(['#22c55e', '#22c55e', '#22c55e', '#38bdf8', '#f59e0b']);
        dots += '<span style="display:inline-block;width:6px;height:6px;margin-left:6px;border-radius:50%;background:' + c + ';box-shadow:0 0 6px ' + c + ';' +
          (reduce ? '' : 'animation:je-blink ' + rnd(0.2, 0.9).toFixed(2) + 's ' + rnd(0, 0.6).toFixed(2) + 's infinite') + '"></span>';
      }
      units += '<div style="display:flex;align-items:center;justify-content:space-between;height:26px;margin:6px 0;padding:0 10px;border-radius:4px;background:#1e293b;border:1px solid #334155">' +
        '<span style="color:#64748b;font-size:11px">' + ['router', 'switch', 'pve-01', 'pve-02', 'nas', 'ups'][u] + '</span><span>' + dots + '</span></div>';
    }
    panel('right', 260, '<div style="padding:16px 16px 12px"><div style="color:#86efac;font-weight:700;margin-bottom:6px">homelab · rack</div>' + units +
      '<div style="color:#64748b;font-size:11px;margin-top:8px">uptime 412 days · do not touch</div></div>', 4.8);
  }

  // ---------------------------------------------------------------- the eggs
  var eggs = {
    // Semiconductors
    chip: function () { toast('Chips down. Handle with ESD care.'); chipRain(); },
    wafer: function () { toast('300 mm of pure silicon. Mind the notch.'); scatter(12, [48, 112], waferSvg, 'je-wafer', 2.5); },
    litho: function () {
      toast('13.5 nm EUV light, a tin plasma and some very expensive mirrors.');
      var st = stage();
      add(euvSvg(), 'position:absolute;left:max(12px,3vw);top:' + st.mid + 'px;width:min(300px,72vw,' + Math.floor(st.h * 300 / 470) + 'px);transform:translateY(-50%);border-radius:20px;' +
        'background:#030620;border:1px solid rgba(168,85,247,.35);box-shadow:0 20px 60px rgba(76,29,149,.45);opacity:0;' +
        'animation:' + (reduce ? 'je-fade' : 'je-slide-l') + ' 5.4s ease both');
      clear(5600);
    },
    etch: function () {
      toast('Anisotropic etch: straight down, no undercut.');
      rain(60, function () { return '<div style="width:2px;height:' + Math.round(rnd(14, 40)) + 'px;background:linear-gradient(#a78bfa,transparent);border-radius:2px"></div>'; });
    },
    yield: function () { toast('Die yield: 99.9%. (Nobody believes the other 0.1%.)'); },
    moore: function () { toast("Moore's law: transistor count doubles about every two years. For now."); },
    fab: function () { toast('Cleanroom rule 1: no one talks about particle counts. Rule 2: everyone does.'); },
    nano: function () { toast('A human hair is ~80,000 nm wide. Node names are marketing, not measurements.'); },
    sand: function () { toast('Sand in. Intelligence out. Many steps in between.'); },

    // Home Assistant
    hass: function () { eggs.homeassistant(); },
    homeassistant: function () {
      toast('Home Assistant: 3 updates, 2 repairs and 1 entity that has been "unavailable" since 2023.');
      scatter(10, [40, 84], function () { return houseSvg(pick(['#18bcf2', '#38bdf8', '#0ea5e9'])); }, 'je-burst', 2.6);
    },
    lights: function () { toast('light.turn_on: entity_id: all'); lightsOut(); },
    esphome: function () { toast('YAML in. Firmware out. Mostly.'); otaPanel(); },
    zigbee: function () { toast('Zigbee mesh healed itself. Again. At 3 a.m.'); mesh(); },
    mqtt: function () { toast('Subscribed to #. Regretting it already.'); mqttBursts(); },
    mmwave: function () { toast('LD2410: presence detected. Yes, even when you sit perfectly still.'); radar(); },
    automation: function () { toast('If this, then that. Unless it is 3 a.m., then all the lights.'); leds(18); },

    // 3D printing
    print: function () { toast('Printing… ETA 7 h 42 min. Then 9 h 10 min. Then 6 h.'); printerPanel(); },
    gcode: function () { toast('Homing… then everything else.'); gcodePanel(); },
    spaghetti: function () {
      toast('Spaghetti detected. The first layer was a lie.');
      rain(26, function () {
        var d = 'M2 10', x = 2;
        for (var i = 0; i < 8; i++) { x += 9; d += ' Q' + (x - 4) + ' ' + rnd(0, 20).toFixed(1) + ' ' + x + ' ' + rnd(4, 16).toFixed(1); }
        return '<svg width="80" height="22" viewBox="0 0 80 22"><path d="' + d + '" fill="none" stroke="' + pick(['#f97316', '#facc15', '#ef4444', '#22c55e']) + '" stroke-width="2.4" stroke-linecap="round"/></svg>';
      });
    },
    pla: function () { toast('PLA: prints easy, smells like waffles, melts in the car.'); },
    petg: function () { toast('PETG: strong, glossy, and it strings like it means it.'); },

    // Electronics and DIY
    solder: function () { toast('Flux smoke: the smell of progress.'); puffs(14, false); },
    smoke: function () { toast('You let the magic smoke out. Electronics run on it.'); puffs(20, true); },
    pcb: function () { toast('DRC passed. 0 errors, 37 warnings you will ignore.'); traces('#22c55e', 14); },
    led: function () { toast('Every project needs at least one LED. Most need twelve.'); leds(30); },
    resistor: function () { toast('Brown, black, red: 1 kΩ. Gold: give or take 5%.'); rain(30, resistorSvg); },
    ohm: function () { toast('V = I × R. Ohm never takes a day off.'); },
    esp32: function () { toast('ESP32: 240 MHz, Wi-Fi, Bluetooth, and a boot loop for every occasion.'); },
    arduino: function () { toast('void loop() { blink(); }'); leds(12); },
    raspi: function () { toast('Under-voltage detected. Again.'); },

    // Homelab
    homelab: function () { toast("It's not a homelab, it's a lifestyle."); rackPanel(); },
    dns: function () { toast("It's not DNS. There's no way it's DNS. It was DNS."); },
    sudo: function () { toast('jnan is not in the sudoers file. This incident will be reported.'); },
    proxmox: function () { toast('Another VM? Sure. RAM is a state of mind.'); },
    backup: function () { toast('A backup only exists once you have restored from it.'); },

    // Hint
    eggs: function () { toast('Try: wafer, litho, lights, mqtt, mmwave, print, gcode, solder, pcb, homelab. More in the console.'); }
  };

  // ---------------------------------------------------------------- typing detection
  // Longest words first. A word that is the start of a longer one waits briefly in case you are still typing.
  var buf = '', pend = null;
  var words = Object.keys(eggs).sort(function (a, b) { return b.length - a.length; });
  function fire(w) { try { eggs[w](); } catch (e) {} }
  function stillTyping(w) {
    return words.some(function (L) {
      if (L.length <= w.length || L.indexOf(w) !== 0) return false;
      for (var k = w.length + 1; k <= L.length; k++) if (buf.slice(-k) === L.slice(0, k)) return true;
      return false;
    });
  }
  function hasLonger(w) { return words.some(function (L) { return L.length > w.length && L.indexOf(w) === 0; }); }

  addEventListener('keydown', function (e) {
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    konami(e.key);
    if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-16);
    if (pend) {
      clearTimeout(pend.timer);
      var p = pend.word;
      pend = null;
      if (!stillTyping(p)) fire(p);
    }
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (buf.slice(-w.length) !== w) continue;
      if (hasLonger(w)) {
        pend = { word: w, timer: setTimeout(function () { var q = pend && pend.word; pend = null; if (q) fire(q); }, 650) };
      } else {
        buf = '';
        fire(w);
      }
      break;
    }
  });

  // Konami code: route a PCB across the page and light it up.
  var seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], pos = 0;
  function konami(k) {
    if (!k) return;
    var key = k.length === 1 ? k.toLowerCase() : k;
    pos = key === seq[pos] ? pos + 1 : key === seq[0] ? 1 : 0;
    if (pos === seq.length) {
      pos = 0;
      toast('↑↑↓↓←→←→BA: board routed, LEDs populated.');
      traces('#22c55e', 14);
      leds(20);
    }
  }

  try {
    console.log('%cHello, fellow tinkerer.', 'font:700 16px monospace;color:#22c55e');
    console.log('Type anywhere on the page: ' + Object.keys(eggs).join(', ') + '. Or try the Konami code.');
  } catch (e) {}
})();
