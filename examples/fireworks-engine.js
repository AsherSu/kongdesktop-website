// Generated from fireworks-atlas 1.1.1, src/pyrotechnics.ts in fireworks.zip.
"use strict";
var FireworksAtlas = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // fireworks-atlas/src/pyrotechnics.ts
  var pyrotechnics_exports = {};
  __export(pyrotechnics_exports, {
    COLORS: () => COLORS,
    HORIZON: () => HORIZON,
    MAX_ROCKETS: () => MAX_ROCKETS,
    SHAPES: () => SHAPES,
    choose: () => choose,
    launch: () => launch,
    paint: () => paint
  });
  var HORIZON = 566;
  var MAX_ROCKETS = 30;
  var patterns = ["chrysanthemum", "rings", "willow", "heart", "spiral", "star", "saturn"];
  var palettes = [
    ["#FFE1A3", "#F0AE53", "#F78A56", "#FFEFC5", "gold"],
    ["#C8EBFF", "#7CB8E2", "#A297ED", "#EEF2FF", "blue"],
    ["#FFC0C4", "#F9809B", "#F3BA7B", "#FFE6D8", "rose"],
    ["#BCFFEE", "#67E1C8", "#6FB8F5", "#E4FFF7", "blue"],
    ["#EBCBFF", "#BE91FC", "#EE9DD9", "#FFF0FF", "rose"],
    ["#FFCB9F", "#FF8C5A", "#F66A81", "#FFF4CA", "gold"]
  ];
  var SHAPES = patterns.length;
  var COLORS = palettes.length;
  var { random, round, sin, cos, PI } = Math;
  var tau = 2 * PI;
  var unit = (v) => Math.min(1, Math.max(0, v));
  var tint = (color, opacity) => color + round(255 * unit(opacity)).toString(16).padStart(2, "0");
  function choose(bag, count) {
    if (!bag.length) bag.push(-1);
    if (bag.length === 1) for (let i = 0; i < count; ++i) bag.push(i);
    let index = 1 + Math.floor(random() * (bag.length - 1));
    if (bag[index] === bag[0]) index = index === count ? 1 : index + 1;
    bag[0] = bag.splice(index, 1)[0];
    return bag[0];
  }
  function launch(x, y, id, shape, color) {
    const kind = patterns[shape];
    const from = 288 + (x - 288) * 0.22 + (random() - 0.5) * 80;
    const distance = Math.hypot(x - from, HORIZON - y);
    const radius = Math.min(117 + random() * 33, 56 + (HORIZON - y) * 0.32);
    const phase = random() * tau;
    const tilt = (random() - 0.5) * 0.84;
    const sparks = [];
    for (let i = 0; i < 48; i++) {
      const slot = i % 16;
      const pass = Math.floor(i / 16);
      const f = (slot + pass / 3) / 16;
      let angle = tau * f + phase;
      let speed = 0.96 + random() * 0.04;
      let delay = random() * 0.055;
      let fall = 53 + random() * 38;
      let tail = 0.075 + random() * 0.12;
      if (kind === "chrysanthemum") {
        speed = 0.47 + random() * 0.55;
        angle += (random() - 0.5) * 0.09;
      } else if (kind === "rings") {
        if (slot % 2) {
          speed *= 0.58;
          delay += 0.18;
        }
      } else if (kind === "willow") {
        angle = PI * (1.05 + f * 0.9);
        speed *= 0.59 + 0.45 * random();
        fall = 163 + random() * 83;
        tail = 0.33 + 0.12 * random();
      } else if (kind === "spiral") {
        const arm = slot % 2;
        const u = (Math.floor(slot / 2) + pass / 3) / 8;
        angle = phase + arm * PI + u * 5.4;
        speed = 0.17 + 0.87 * u;
        delay = u * 0.32;
      }
      let dx = cos(angle) * speed, dy = sin(angle) * speed;
      if (kind === "heart") {
        const a = tau * f;
        dx = sin(a) ** 3;
        dy = -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a) + 2) / 16;
      } else if (kind === "star") {
        const k = Math.floor(f * 10), part = f * 10 - k;
        const a = k * PI / 5 - PI / 2 + tilt, b = a + PI / 5;
        const p = (1 - part) * (k % 2 ? 0.47 : 1), q = part * (k % 2 ? 1 : 0.47);
        dx = cos(a) * p + cos(b) * q;
        dy = sin(a) * p + sin(b) * q;
      } else if (kind === "saturn") {
        const w = dx * (slot % 2 ? 0.49 : 1.12), h = dy * (slot % 2 ? 0.49 : 0.19);
        dx = w * cos(tilt) - h * sin(tilt);
        dy = w * sin(tilt) + h * cos(tilt);
      }
      sparks.push({ dx: dx * radius, dy: dy * radius, size: 1.55 + random() * 1.7, delay, fall, tail });
    }
    return {
      id,
      start: null,
      x,
      y,
      from,
      radius,
      sparks,
      colors: palettes[color],
      load: 1,
      scale: 0,
      halo: "assets/" + palettes[color][4] + ".png",
      bend: (random() - 0.5) * Math.min(56, distance * 0.25),
      spin: kind === "spiral" ? random() < 0.5 ? -1.5 : 1.5 : 0,
      flight: 0.24 + Math.min(0.48, distance / 950),
      life: kind === "willow" ? 2.55 : 2.05 + random() * 0.35
    };
  }
  function dot(c, x, y, size) {
    const r = Math.max(1, round(size)), k = round(r * 0.5);
    c.moveTo(x - k, y - r);
    c.lineTo(x + k, y - r);
    c.lineTo(x + r, y);
    c.lineTo(x + k, y + r);
    c.lineTo(x - k, y + r);
    c.lineTo(x - r, y);
    c.closePath();
  }
  function ember(c, x, y, radius, color, alpha) {
    c.beginPath();
    dot(c, round(x), round(y), radius);
    c.fill(tint(color, alpha));
  }
  function trail(c, r, age) {
    const p = unit(age / r.flight);
    const opacity = 1 - unit((age - r.flight) / 0.8);
    if (!opacity || p === 1 && r.load > 10) return;
    const x = (t) => round(r.from + (r.x - r.from) * t + r.bend * 4 * t * (1 - t));
    const y = (t) => round(HORIZON + (r.y - HORIZON) * t * (1.6 - 0.6 * t));
    const steps = r.load > 10 ? 5 : 11;
    c.beginPath();
    c.moveTo(round(r.from), HORIZON);
    for (let j = 1; j <= steps; j++) c.lineTo(x(p * j / steps), y(p * j / steps));
    c.stroke(tint(r.colors[1], opacity), 1.35);
    if (r.load <= 3) {
      c.beginPath();
      for (let i = 1; i <= 7; i++) {
        const t = p * i / 8;
        dot(c, x(t) + round(sin(i * 5) * 4), y(t) + round(4 * (p - t)), 1.35);
      }
      c.fill(tint(r.colors[0], opacity * 0.88));
    }
    if (p < 1) {
      if (r.load <= 10) ember(c, x(p), y(p), 9, r.colors[0], 0.19);
      ember(c, x(p), y(p), 3, r.colors[3], 1);
    }
  }
  function burst(c, r, t) {
    if (!r.scale) r.scale = Math.min(1, Math.sqrt(5 / r.load));
    const life = t / r.life;
    const light = 1 - unit((life - 0.32) / 0.68) ** 1.45;
    const detailed = r.load <= 3;
    const groups = r.load <= 7 ? 4 : 2;
    const count = r.load <= 10 ? 48 : r.load <= 15 ? 32 : r.load <= 20 ? 24 : 16;
    const turn = r.spin * (1 - Math.exp(-2.7 * t));
    const ct = cos(turn), st = sin(turn);
    if (r.load <= 10 || t < 0.04) {
      ember(c, r.x, r.y, 2.6 + 5 * Math.exp(-t * 8), r.colors[3], light * (1 - life));
      if (r.load > 10) return;
    }
    for (let g = 0; g < groups; g++) {
      const color = r.colors[g];
      const points = [];
      let lines = 0;
      c.beginPath();
      for (let i = g; i < count; i += groups) {
        const s = r.sparks[i], age = t - s.delay;
        if (age <= 0) continue;
        const spread = r.scale * (1 - Math.exp(-4.5 * age));
        const fall = r.scale * s.fall * (age / r.life) ** 2;
        const dx = (s.dx * ct - s.dy * st) * spread;
        const dy = (s.dy * ct + s.dx * st) * spread;
        const x = round(r.x + dx), y = round(r.y + dy + fall);
        if (y > HORIZON - 3 || y < 0 || x < 0 || x > 600) continue;
        const lag = s.tail * (1 - life) * (detailed ? 1 : 0.72);
        const tx = round(x - dx * lag + dy * r.spin * 0.055);
        const ty = round(y - dy * lag - fall * 0.16 - dx * r.spin * 0.055);
        c.moveTo(tx, Math.min(HORIZON, ty === y && tx === x ? y + 1 : ty));
        c.lineTo(x, y);
        lines++;
        if (detailed) points.push(x, y, s.size * (1 - 0.48 * life));
      }
      if (!detailed && g === 1 && t > 0.08) {
        const x = round(r.x + 17 * sin(r.id + 3 * t)), y = 585 + r.id * 29 % 75;
        c.moveTo(x - 10, y);
        c.lineTo(x + 10, y);
        lines++;
      }
      if (!lines) continue;
      c.stroke(tint(color, light * (detailed ? 0.84 : 0.96)), detailed ? 0.86 : g % 2 ? 2.25 : 3.1);
      if (detailed) {
        c.beginPath();
        for (let i = 0; i < points.length; i += 3) dot(c, points[i], points[i + 1], points[i + 2]);
        c.fill(tint(color, light));
      }
    }
    if (detailed && t > 0.06) {
      c.beginPath();
      for (let j = 0; j < 6; j++) {
        const x = round(r.x + 27 * sin(j * 13.8 + t * 2));
        const y = round(HORIZON + 11 + j * 14 + life * 7);
        const w = round((26 - j * 3) * (0.6 + 0.4 * cos(j * 2 + t * 6)));
        c.moveTo(x - w, y);
        c.lineTo(x + w, y);
      }
      c.stroke(tint(r.colors[1], unit((t - 0.06) * 5) * light * 0.62), 0.85);
    }
  }
  function paint(c, r, age, count) {
    r.load = Math.max(r.load, count);
    trail(c, r, age);
    if (age >= r.flight) burst(c, r, age - r.flight);
  }
  return __toCommonJS(pyrotechnics_exports);
})();
