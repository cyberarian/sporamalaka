import * as THREE from 'three';

export interface PosterAtlasHandle {
  texture: THREE.CanvasTexture;
  gridSize: number;
  updateAtlas: (imageSources: string[]) => void;
  getCellsForSource: (source: string) => number[];
  dispose: () => void;
}

/**
 * Generates an 18x18 artwork texture atlas (324 real-image slots) composited exclusively
 * from curator-supplied artwork scans (local WebP/AVIF/uploads or https URLs).
 * Unassigned slots remain clean neutral dark frames with zero procedural/mockup graphics.
 */
export function createArtworkAtlas(
  maxAnisotropy: number,
  initialImages: string[]
): PosterAtlasHandle {
  const gridSize = 18;
  const tileSize = 120;
  const canvasSize = gridSize * tileSize;
  const totalCells = gridSize * gridSize;

  const imageCells: number[] = [];
  for (let c = 0; c < totalCells; c++) {
    imageCells.push(c);
  }

  const canvas = document.createElement('canvas');
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;

  let disposed = false;
  let activeGeneration = 0;
  const sourceCellMap = new Map<string, number[]>();

  const getCellsForSource = (source: string): number[] => {
    const trimmed = source.trim();
    if (!trimmed) return [];
    return sourceCellMap.get(trimmed) ?? [];
  };

  const paintBlankSlot = (cellIndex: number) => {
    if (!ctx) return;
    const col = cellIndex % gridSize;
    const row = Math.floor(cellIndex / gridSize);
    const dx = col * tileSize;
    const dy = row * tileSize;
    const cx = dx + tileSize / 2;
    const cy = dy + tileSize / 2;

    ctx.fillStyle = '#0e0e14';
    ctx.fillRect(dx, dy, tileSize, tileSize);

    // Subtle hairline plate border
    ctx.strokeStyle = 'rgba(242, 240, 235, 0.08)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(dx + 4, dy + 4, tileSize - 8, tileSize - 8);

    // Archival corner registration ticks
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.24)';
    ctx.lineWidth = 1.2;
    const t = 8;
    const m = 10;
    ctx.beginPath();
    // top-left
    ctx.moveTo(dx + m, dy + m + t);
    ctx.lineTo(dx + m, dy + m);
    ctx.lineTo(dx + m + t, dy + m);
    // top-right
    ctx.moveTo(dx + tileSize - m - t, dy + m);
    ctx.lineTo(dx + tileSize - m, dy + m);
    ctx.lineTo(dx + tileSize - m, dy + m + t);
    // bottom-left
    ctx.moveTo(dx + m, dy + tileSize - m - t);
    ctx.lineTo(dx + m, dy + tileSize - m);
    ctx.lineTo(dx + m + t, dy + tileSize - m);
    // bottom-right
    ctx.moveTo(dx + tileSize - m - t, dy + tileSize - m);
    ctx.lineTo(dx + tileSize - m, dy + tileSize - m);
    ctx.lineTo(dx + tileSize - m, dy + tileSize - m - t);
    ctx.stroke();

    // Subtle center hairline cross
    ctx.strokeStyle = 'rgba(242, 240, 235, 0.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy);
    ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx, cy + 8);
    ctx.stroke();
  };

  const updateAtlas = (imageSources: string[]) => {
    if (disposed || !ctx) return;
    activeGeneration += 1;
    const gen = activeGeneration;
    sourceCellMap.clear();

    ctx.fillStyle = '#0d0d11';
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    for (let c = 0; c < totalCells; c++) {
      paintBlankSlot(c);
    }
    texture.needsUpdate = true;

    const uniqueSources = Array.from(
      new Set(imageSources.map((s) => s.trim()).filter(Boolean))
    );
    if (uniqueSources.length === 0) return;

    uniqueSources.forEach((src, srcIdx) => {
      if (srcIdx >= imageCells.length) return;
      const cellIndex = imageCells[srcIdx];
      sourceCellMap.set(src, [cellIndex]);

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onerror = () => {
        if (disposed || gen !== activeGeneration) return;
        paintBlankSlot(cellIndex);
        texture.needsUpdate = true;
      };
      img.onload = () => {
        if (disposed || gen !== activeGeneration || !ctx) return;

        const col = cellIndex % gridSize;
        const row = Math.floor(cellIndex / gridSize);
        const dx = col * tileSize;
        const dy = row * tileSize;

        ctx.save();
        ctx.fillStyle = '#ddd7c9';
        ctx.fillRect(dx, dy, tileSize, tileSize);

        const pad = 4;
        const dw = tileSize - pad * 2;
        const dh = tileSize - pad * 2;
        ctx.drawImage(img, 0, 0, img.width, img.height, dx + pad, dy + pad, dw, dh);

        ctx.strokeStyle = 'rgba(10, 10, 12, 0.85)';
        ctx.lineWidth = 3;
        ctx.strokeRect(dx + 1.5, dy + 1.5, tileSize - 3, tileSize - 3);
        ctx.restore();

        texture.needsUpdate = true;
      };
      img.src = src;
    });
  };

  updateAtlas(initialImages);

  return {
    texture,
    gridSize,
    updateAtlas,
    getCellsForSource,
    dispose: () => {
      disposed = true;
      texture.dispose();
    },
  };
}
