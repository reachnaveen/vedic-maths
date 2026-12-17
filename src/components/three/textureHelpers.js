import * as THREE from 'three';

const textureCache = new Map();

// Generates crisp, high-DPI glossy toy-block CanvasTextures 100% offline!
export function createFaceTexture({
  text,
  subText = '',
  bgTop = '#FBBF24',
  bgBottom = '#F97316',
  textColor = '#FFFFFF',
  borderColor = '#FFFFFF'
}) {
  const key = `${text}|${subText}|${bgTop}|${bgBottom}|${textColor}|${borderColor}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Rich gradient background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, bgTop);
  grad.addColorStop(1, bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle glossy highlight arc at top
  const shine = ctx.createRadialGradient(size * 0.3, size * 0.2, 10, size * 0.3, size * 0.2, size * 0.65);
  shine.addColorStop(0, 'rgba(255,255,255,0.34)');
  shine.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, size, size);

  // Chunky rounded inner frame
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 22;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.roundRect(24, 24, size - 48, size - 48, 56);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Main bold text
  const label = String(text ?? '');
  let fontSize = 210;
  if (label.length >= 6) fontSize = 104;
  else if (label.length === 5) fontSize = 122;
  else if (label.length === 4) fontSize = 142;
  else if (label.length === 3) fontSize = 166;

  ctx.font = `800 ${fontSize}px Fredoka, Nunito, "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Soft drop shadow for 3D pop
  ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
  ctx.fillText(label, size / 2 + 5, (subText ? size * 0.44 : size * 0.51) + 7);

  ctx.fillStyle = textColor;
  ctx.fillText(label, size / 2, subText ? size * 0.44 : size * 0.51);

  if (subText) {
    ctx.font = `800 56px Nunito, "Segoe UI", sans-serif`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.fillText(subText.toUpperCase(), size / 2, size * 0.77);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  textureCache.set(key, tex);
  return tex;
}
