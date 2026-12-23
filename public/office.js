/**
 * Pixel office of Grade Tycoon. Draws whatever `state` says and never changes the rules.
 * Sprites, tile maths and seating come from the Grade trainer (scripts/art, src/render).
 */
const Office = (() => {
  const PX = (key) => `assets/px/${key}.png?v=1`;
  /** Sprite origin (back corner of its tile) and size. */
  const BOX = {
    'rooms/t1_10': [248, 82, 496, 334],
    'rooms/t2_11': [272, 82, 544, 358],
    'rooms/t3_12': [296, 82, 592, 382],
    'decor/plant': [18, 29, 42, 53],
    'decor/sofa': [28, 23, 82, 64],
    'decor/coffee': [24, 35, 54, 62],
    'decor/conference': [46, 15, 96, 64],
    'decor/server': [24, 49, 56, 76],
    'decor/bookshelf': [16, 50, 46, 73],
    'decor/tree': [22, 53, 52, 80],
    'decor/arcade': [22, 43, 52, 69],
    'decor/desk0': [22, 30, 74, 68],
    'decor/desk1': [22, 30, 74, 68],
    'decor/desk2': [22, 30, 74, 68],
    'decor/desk3': [22, 30, 74, 68],
    'decor/desk4': [22, 30, 74, 68],
    'decor/desk5': [22, 30, 74, 68],
    'decor/chair0': [4, 19, 36, 46],
    'decor/chair1': [4, 19, 36, 46],
    'decor/chair2': [4, 19, 36, 46],
  };
  const CELL = { w: 26, h: 48 };
  const FRAMES = ['idle', 'blink', 'tired', 'walk0', 'walk1', 'walk2', 'walk3', 'back0', 'back1', 'back2', 'back3', 'sit0', 'sit1', 'sitTired0', 'sitTired1'];
  const NAMES = ['Alex', 'Nastya', 'Denis', 'Ivan', 'Kate', 'Tomas', 'Maria', 'Jakub', 'Olga', 'Petr', 'Nina', 'Sam'];
  const GRID = { 1: 10, 2: 11, 3: 12 };
  /** kind, tile x, tile y, width, depth, from which office tier */
  const DECOR = [
    ['plant', 0, 0, 1, 1, 1],
    ['sofa', 7, 0, 2, 1, 1],
    ['coffee', 0, 3, 1, 1, 1],
    ['server', 0, 6, 1, 1, 1],
    ['conference', 7, 4, 2, 2, 1],
    ['bookshelf', 9, 0, 1, 1, 2],
    ['tree', 9, 8, 1, 1, 2],
    ['arcade', 7, 8, 1, 1, 3],
    ['tree', 11, 0, 1, 1, 3],
  ];
  const HEAD_ROOM = 14;

  const images = {};
  const image = (key) => {
    if (!images[key]) {
      images[key] = new Image();
      images[key].src = PX(key);
    }
    return images[key].complete && images[key].naturalWidth ? images[key] : null;
  };

  const iso = (gx, gy) => ({ x: (gx - gy) * 24, y: (gx + gy) * 12 });
  const corner = (gx, gy, a = 0, b = 0, z = 0) => {
    const p = iso(gx - 0.5 + a / 12, gy - 0.5 + b / 12);
    return { x: p.x, y: p.y - z };
  };
  /** Left tile of a desk; the chair stands on the row behind it. */
  const deskSlot = (i) => ({ gx: 1 + (i % 3) * 2, gy: 2 + Math.floor(i / 3) * 3 });
  const rnd = (a, b) => a + Math.random() * (b - a);

  function blockedTiles(tier, desks) {
    const blocked = new Set();
    for (const [, gx, gy, w, h, from] of DECOR) {
      if (from > tier) continue;
      for (let x = gx; x < gx + w; x++) for (let y = gy; y < gy + h; y++) blocked.add(`${x}:${y}`);
    }
    for (let i = 0; i < desks; i++) {
      const { gx, gy } = deskSlot(i);
      blocked.add(`${gx}:${gy}`).add(`${gx + 1}:${gy}`);
    }
    return blocked;
  }

  /** Shortest walk over free tiles, without the starting one. */
  function findPath(grid, blocked, from, to) {
    const id = (x, y) => `${x}:${y}`;
    const prev = new Map([[id(...from), null]]);
    const queue = [from];
    for (let i = 0; i < queue.length; i++) {
      const [x, y] = queue[i];
      if (x === to[0] && y === to[1]) {
        const path = [];
        for (let at = queue[i]; at; at = prev.get(id(...at))) path.unshift(at);
        return path.slice(1);
      }
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const next = [x + dx, y + dy];
        const key = id(...next);
        if (next[0] < 0 || next[1] < 0 || next[0] >= grid || next[1] >= grid) continue;
        if (prev.has(key) || blocked.has(key)) continue;
        prev.set(key, queue[i]);
        queue.push(next);
      }
    }
    return [];
  }

  let people = {};
  let view = null;
  let lastDraw = 0;
  const low = document.createElement('canvas');
  const mid = document.createElement('canvas');

  function walkTo(c, goal, to, grid, blocked) {
    if (c.seated) {
      c.seated = false;
      c.tile = c.door;
      Object.assign(c, iso(...c.door));
    }
    c.goal = goal;
    c.path = findPath(grid, blocked, c.tile, to);
    if (goal === 'seat' && !c.path.length) c.tile = to;
  }

  function move(c, emp, step, now, grid, blocked) {
    const working = emp.status === 'working';
    if (working) {
      if (!c.seated && c.goal !== 'seat') walkTo(c, 'seat', c.door, grid, blocked);
    } else if (now > c.nextMove && !c.path.length) {
      c.nextMove = now + rnd(3000, 8000);
      if (Math.random() < 0.4) {
        if (!c.seated) walkTo(c, 'seat', c.door, grid, blocked);
      } else {
        const free = [];
        for (let x = 0; x < grid; x++) {
          for (let y = 0; y < grid; y++) if (!blocked.has(`${x}:${y}`)) free.push([x, y]);
        }
        walkTo(c, 'walk', free[Math.floor(Math.random() * free.length)], grid, blocked);
      }
    }
    const next = c.path[0];
    c.walking = !!next;
    if (next) {
      const to = iso(...next);
      const dx = to.x - c.x;
      const dy = to.y - c.y;
      const dist = Math.hypot(dx, dy);
      const speed = (working ? 1.6 : 0.7) * step;
      if (dist <= speed) {
        Object.assign(c, to);
        c.tile = next;
        c.path.shift();
      } else {
        c.x += (dx / dist) * speed;
        c.y += (dy / dist) * speed;
        c.back = dy < -0.01;
        c.flip = dx < 0;
      }
      c.walked += speed;
    } else if (!c.seated && c.goal === 'seat') {
      Object.assign(c, c.seat, { seated: true, back: false, flip: false });
    } else {
      c.back = false;
    }
  }

  /** Bubbles and people overlap: a tap goes to the nearest one in need within a finger of it. */
  function nearestInNeed(ev, layer, fallback) {
    if (!ev.clientX && !ev.clientY) return fallback; // keyboard
    const box = layer.getBoundingClientRect();
    const x = ev.clientX - box.left;
    const y = ev.clientY - box.top;
    let best = fallback;
    let bestDist = 40;
    for (const [id, c] of Object.entries(people)) {
      if (!c.need) continue;
      const dist = Math.min(Math.hypot(x - c.hit.x, y - c.hit.y), Math.hypot(x - c.hit.x, y - c.heartY));
      if (dist < bestDist) {
        best = id;
        bestDist = dist;
      }
    }
    return best;
  }

  function frameOf(c, emp, tired, now) {
    if (c.walking) return `${c.back ? 'back' : 'walk'}${Math.floor(c.walked / 7) % 4}`;
    if (c.seated) {
      const typing = emp.status === 'working' ? Math.floor(now / 180) % 2 : 0;
      return `${tired ? 'sitTired' : 'sit'}${typing}`;
    }
    if (tired) return 'tired';
    return (now + c.phase) % 3600 < 140 ? 'blink' : 'idle';
  }

  /** One animation frame. `mood(emp)` is green, yellow or red. */
  function draw({ canvas, layer, state, tier, mood, onPerson }) {
    const now = performance.now();
    if (now - lastDraw < 30) return;
    const step = Math.min(4, (now - lastDraw) / 16.67);
    lastDraw = now;

    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const grid = GRID[tier];
    const roomKey = `rooms/t${tier}_${grid}`;
    const [rox, roy, rw, rh] = BOX[roomKey];
    const north = corner(0, 0);
    const ox = rox - north.x;
    const oy = roy - north.y + HEAD_ROOM;
    const W = rw;
    const H = rh + HEAD_ROOM;

    // Whole device pixels per sprite pixel when that costs little size.
    const fit = Math.min(3, (cssW - 8) / W, (cssH - 8) / H) * dpr;
    const whole = Math.floor(fit);
    const scale = whole >= 1 && whole / fit > 0.93 ? whole : fit;
    const left = Math.round((cssW * dpr - W * scale) / 2);
    const top = Math.round((cssH * dpr - H * scale) / 2);
    view = { ox, oy, scale: scale / dpr, left: left / dpr, top: top / dpr };

    if (low.width !== W || low.height !== H) {
      low.width = W;
      low.height = H;
    }
    const g = low.getContext('2d');
    g.clearRect(0, 0, W, H);

    const items = [];
    const sprite = (key, gx, gy, depth) => {
      const at = corner(gx, gy);
      items.push({ z: at.y + depth, img: image(key), x: at.x - BOX[key][0], y: at.y - BOX[key][1] });
    };
    const room = image(roomKey);
    if (room) g.drawImage(room, 0, HEAD_ROOM);
    for (const [kind, gx, gy, w, h, from] of DECOR) {
      if (from <= tier) sprite(`decor/${kind}`, gx, gy, (w + h) * 6);
    }
    state.desks.forEach((_, i) => {
      const { gx, gy } = deskSlot(i);
      sprite(`decor/chair${i % 3}`, gx, gy - 1, 14);
      sprite(`decor/desk${(i * 5) % 6}`, gx, gy, 18);
    });

    const blocked = blockedTiles(tier, state.desks.length);
    for (const id of Object.keys(people)) {
      if (state.employees.some((e) => e.id === id)) continue;
      people[id].el.remove();
      delete people[id];
    }
    const over = [];
    for (const emp of state.employees) {
      let c = people[emp.id];
      if (!c) {
        const { gx, gy } = deskSlot(emp.deskIndex);
        const seat = corner(gx, gy - 1, 12, 5, 13);
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'sprite';
        // A real element, not canvas pixels: it keeps its size however far the office is zoomed out.
        const heart = document.createElement('i');
        heart.className = 'heart';
        el.appendChild(heart);
        el.onclick = (ev) => onPerson(nearestInNeed(ev, layer, emp.id));
        layer.appendChild(el);
        c = people[emp.id] = {
          el, heart, seat, ...seat,
          seatZ: corner(gx, gy - 1).y + 17,
          door: [gx, gy - 1], tile: [gx, gy - 1],
          path: [], goal: 'seat', seated: true, walked: 0, phase: rnd(0, 3600), nextMove: now + rnd(800, 3000),
        };
      }
      move(c, emp, step, now, grid, blocked);
      const band = mood(emp);
      const x = Math.round(c.x);
      const y = Math.round(c.y);
      const headY = y - (c.seated ? 33 : 48);
      items.push({
        z: c.seated ? c.seatZ : c.y,
        img: image(`people/${emp.role}`),
        frame: FRAMES.indexOf(frameOf(c, emp, band === 'red', now)),
        row: Math.max(0, NAMES.indexOf(emp.name)),
        flip: c.flip,
        x,
        y,
      });
      const work = emp.workId && [...state.leads, ...state.projects].find((w) => w.id === emp.workId);
      const progress = c.seated && work ? work.progress : null;
      if (progress != null) over.push({ x, headY, progress });

      const label = `${emp.name} · ${t(band === 'green' ? 'OK' : band === 'yellow' ? 'tired, $300 bonus' : 'about to quit, $300 bonus')}`;
      if (c.label !== label) {
        c.label = label;
        c.el.setAttribute('aria-label', label);
        c.el.dataset.label = label;
      }
      c.need = { green: 0, yellow: 1, red: 2 }[band];
      c.hit = { x: view.left + (x + ox) * view.scale, y: view.top + ((headY + y) / 2 - 4 + oy) * view.scale };
      // Never smaller than a fingertip, however far the office is zoomed out.
      const w = Math.max(44, 30 * view.scale);
      const h = Math.max(48, (y - headY + 8) * view.scale);
      c.el.style.transform = `translate(${c.hit.x - w / 2}px, ${c.hit.y - h / 2}px)`;
      c.el.style.width = `${w}px`;
      c.el.style.height = `${h}px`;
      c.el.style.zIndex = c.need && c.need + 1; // 1 is the floor badges
      const headTop = view.top + (headY - (progress == null ? 0 : 7) + oy) * view.scale;
      c.heartY = headTop - 22;
      c.heart.style.top = `${headTop - (c.hit.y - h / 2)}px`;
      const look = `heart ${band}${state.budget < 300 ? ' poor' : ''}`;
      if (c.heart.className !== look) c.heart.className = look;
    }

    items.sort((a, b) => a.z - b.z);
    for (const s of items) {
      if (!s.img) continue;
      if (s.frame == null) {
        g.drawImage(s.img, s.x + ox, s.y + oy);
        continue;
      }
      g.save();
      g.translate(s.x + ox, s.y + oy - CELL.h);
      if (s.flip) g.scale(-1, 1);
      g.drawImage(s.img, s.frame * CELL.w, s.row * CELL.h, CELL.w, CELL.h, -CELL.w / 2, 0, CELL.w, CELL.h);
      g.restore();
    }
    for (const p of over) {
      const x = p.x + ox;
      const y = p.headY + oy - 6;
      g.fillStyle = '#2b2146';
      g.fillRect(x - 13, y, 26, 6);
      g.fillStyle = '#fff6df';
      g.fillRect(x - 12, y + 1, 24, 4);
      g.fillStyle = '#0351ff';
      g.fillRect(x - 12, y + 1, Math.round((24 * Math.min(100, p.progress)) / 100), 4);
    }

    // Whole-number upscale first, smooth downscale after: every sprite pixel keeps one size.
    const k = Math.max(1, Math.ceil(scale));
    if (mid.width !== W * k || mid.height !== H * k) {
      mid.width = W * k;
      mid.height = H * k;
    }
    const m = mid.getContext('2d');
    m.imageSmoothingEnabled = false;
    m.clearRect(0, 0, mid.width, mid.height);
    m.drawImage(low, 0, 0, mid.width, mid.height);
    const cw = Math.round(cssW * dpr);
    const ch = Math.round(cssH * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    const out = canvas.getContext('2d');
    out.imageSmoothingEnabled = k !== scale;
    out.imageSmoothingQuality = 'high';
    out.clearRect(0, 0, cw, ch);
    out.drawImage(mid, left, top, W * scale, H * scale);
  }

  /** Earned money floats up from whoever shipped the project. */
  function earn(layer, empId, amount) {
    const c = people[empId];
    if (!c || !view) return;
    const el = document.createElement('div');
    el.className = 'moneyFloat';
    el.textContent = `+$${amount}`;
    el.style.left = `${view.left + (c.x + view.ox) * view.scale}px`;
    el.style.top = `${view.top + (c.y - 44 + view.oy) * view.scale}px`;
    el.addEventListener('animationend', () => el.remove());
    layer.appendChild(el);
  }

  function reset(layer) {
    people = {};
    layer.innerHTML = '';
  }

  /** Inline style with one person's portrait for cards. */
  function face(role, name) {
    const row = Math.max(0, NAMES.indexOf(name));
    return `width:52px;height:96px;background-image:url(${PX(`people/${role}`)});background-size:${CELL.w * FRAMES.length * 2}px auto;background-position:0 ${-row * CELL.h * 2}px`;
  }

  return { draw, earn, reset, face, PX, GRID };
})();
