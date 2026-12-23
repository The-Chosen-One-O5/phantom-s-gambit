import * as THREE from 'three';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a worn, cold-toned wooden chess square texture with subtle grain,
 * fine scratches, knife gouges, and darkened edge grime.
 */
export function createWornSquareTexture(isLight: boolean): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(isLight ? 1337 : 7331);

  // Cold weathered wood base
  ctx.fillStyle = isLight ? '#9e9c96' : '#26272b';
  ctx.fillRect(0, 0, size, size);

  // Subtle wood grain bands
  for (let i = 0; i < 120; i++) {
    const y = rand() * size;
    const h = 1.5 + rand() * 5.5;
    const alpha = 0.04 + rand() * 0.08;
    const dark = rand() > 0.45;
    ctx.fillStyle = dark
      ? `rgba(10, 12, 16, ${alpha.toFixed(3)})`
      : isLight
        ? `rgba(210, 214, 218, ${(alpha * 0.7).toFixed(3)})`
        : `rgba(76, 82, 92, ${(alpha * 0.65).toFixed(3)})`;
    ctx.fillRect(0, y, size, h);
  }

  // Aged grime & dark vignette around square border
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.22, size * 0.5, size * 0.5, size * 0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, isLight ? 'rgba(18, 16, 18, 0.34)' : 'rgba(4, 5, 8, 0.52)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine surface scratches & knife gouges
  const scratchCount = isLight ? 42 : 34;
  for (let i = 0; i < scratchCount; i++) {
    const x0 = rand() * size;
    const y0 = rand() * size;
    const ang = (rand() - 0.5) * Math.PI * 1.4;
    const len = 24 + rand() * 140;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;
    const isDeep = rand() > 0.72;

    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(
      (x0 + x1) * 0.5 + (rand() - 0.5) * 14,
      (y0 + y1) * 0.5 + (rand() - 0.5) * 14,
      x1,
      y1
    );
    ctx.lineWidth = isDeep ? 1.8 + rand() * 1.6 : 0.7 + rand() * 0.9;
    ctx.strokeStyle = isDeep
      ? isLight
        ? 'rgba(26, 22, 22, 0.42)'
        : 'rgba(6, 7, 10, 0.62)'
      : isLight
        ? 'rgba(225, 228, 232, 0.22)'
        : 'rgba(110, 118, 130, 0.16)';
    ctx.stroke();
  }

  // Subtle dark speckles / water & age spots
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 4.5;
    ctx.fillStyle = `rgba(12, 10, 12, ${(0.06 + rand() * 0.14).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a dark, scarred wooden table texture with deep gouges, scratches, and grime.
 */
export function createScarredTableTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(90210);

  // Cold dark weathered walnut/ash base
  ctx.fillStyle = '#2b2829';
  ctx.fillRect(0, 0, size, size);

  // Plank seams & grain streaks
  for (let p = 1; p < 4; p++) {
    const py = (p * size) / 4;
    ctx.fillStyle = 'rgba(4, 5, 7, 0.62)';
    ctx.fillRect(0, py - 1.5, size, 3);
  }
  for (let i = 0; i < 180; i++) {
    const y = rand() * size;
    const h = 1 + rand() * 4;
    ctx.fillStyle = rand() > 0.5
      ? `rgba(8, 10, 13, ${(0.08 + rand() * 0.14).toFixed(3)})`
      : `rgba(80, 86, 94, ${(0.04 + rand() * 0.08).toFixed(3)})`;
    ctx.fillRect(0, y, size, h);
  }

  // Deep scratches & claw/knife marks
  for (let i = 0; i < 70; i++) {
    const x0 = rand() * size;
    const y0 = rand() * size;
    const ang = (rand() - 0.5) * 1.6;
    const len = 28 + rand() * 165;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;

    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineWidth = 1.0 + rand() * 2.2;
    ctx.strokeStyle = rand() > 0.4 ? 'rgba(6, 7, 9, 0.58)' : 'rgba(92, 96, 102, 0.22)';
    ctx.stroke();
  }

  // Dried stain blotches
  for (let i = 0; i < 18; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 10 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(18, 8, 9, 0.34)');
    g.addColorStop(1, 'rgba(18, 8, 9, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a transparent RGBA dark blood drop / splatter decal texture.
 */
export function createBloodStainTexture(seed = 404): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(seed);

  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  const cy = size * 0.5;

  // Main dried dark crimson drop cluster
  const mainDrops = 3 + Math.floor(rand() * 4);
  for (let i = 0; i < mainDrops; i++) {
    const dx = (rand() - 0.5) * size * 0.34;
    const dy = (rand() - 0.5) * size * 0.34;
    const rx = 14 + rand() * 34;
    const ry = rx * (0.72 + rand() * 0.45);
    const rot = rand() * Math.PI;

    ctx.save();
    ctx.translate(cx + dx, cy + dy);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
    g.addColorStop(0, 'rgba(68, 4, 7, 0.92)');
    g.addColorStop(0.68, 'rgba(92, 6, 10, 0.86)');
    g.addColorStop(0.92, 'rgba(46, 3, 5, 0.72)');
    g.addColorStop(1, 'rgba(30, 2, 4, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Tiny satellite droplets
  for (let i = 0; i < 18; i++) {
    const ang = rand() * Math.PI * 2;
    const dist = 28 + rand() * 82;
    const x = cx + Math.cos(ang) * dist;
    const y = cy + Math.sin(ang) * dist;
    const r = 1.8 + rand() * 6.5;
    ctx.fillStyle = `rgba(74, 5, 8, ${(0.55 + rand() * 0.38).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a subtle cracked/scuffed texture for damaged chess pieces.
 */
export function createPieceWearTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(5512);

  ctx.fillStyle = '#e8e6e2';
  ctx.fillRect(0, 0, size, size);

  // Grime mottling
  for (let i = 0; i < 55; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 28;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, 'rgba(42, 38, 36, 0.24)');
    g.addColorStop(1, 'rgba(42, 38, 36, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hairline cracks
  for (let c = 0; c < 14; c++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rand() * 5);
    for (let s = 0; s < segs; s++) {
      x += (rand() - 0.5) * 44;
      y += 10 + rand() * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineWidth = 1.1 + rand() * 1.4;
    ctx.strokeStyle = 'rgba(20, 14, 16, 0.65)';
    ctx.stroke();
  }

  // Faint dried dark smear near base
  const stain = ctx.createLinearGradient(0, size * 0.72, 0, size);
  stain.addColorStop(0, 'rgba(65, 8, 10, 0)');
  stain.addColorStop(1, 'rgba(58, 8, 10, 0.34)');
  ctx.fillStyle = stain;
  ctx.fillRect(0, size * 0.72, size, size * 0.28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
