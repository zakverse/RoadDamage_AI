import sampleDetections from '../data/sampleDetections.json';

const CLASS_STYLES = {
  pothole: {
    stroke: '#f59e0b',
    fill: 'rgba(245, 158, 11, 0.14)',
    labelBg: '#f59e0b',
    labelText: '#0f172a',
  },
  crack: {
    stroke: '#f43f5e',
    fill: 'rgba(244, 63, 94, 0.14)',
    labelBg: '#f43f5e',
    labelText: '#ffffff',
  },
  manhole: {
    stroke: '#0ea5e9',
    fill: 'rgba(14, 165, 233, 0.14)',
    labelBg: '#0ea5e9',
    labelText: '#ffffff',
  },
};

const DEFAULT_STYLE = {
  stroke: '#10b981',
  fill: 'rgba(16, 185, 129, 0.14)',
  labelBg: '#10b981',
  labelText: '#ffffff',
};

/**
 * Checks whether precomputed YOLOv8n detections exist for a sample key.
 */
export function hasOfflineSample(sampleKey) {
  return Boolean(sampleKey && sampleDetections[sampleKey]);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load sample image: ${src}`));
    img.src = src;
  });
}

async function renderAnnotatedImage(imageSrc, sampleEntry, detections) {
  const img = await loadImage(imageSrc);
  const width = img.naturalWidth || sampleEntry.width;
  const height = img.naturalHeight || sampleEntry.height;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return imageSrc;
  }

  ctx.drawImage(img, 0, 0, width, height);

  const scaleX = width / sampleEntry.width;
  const scaleY = height / sampleEntry.height;
  const lineWidth = Math.max(2, Math.round(width / 260));
  const fontSize = Math.max(12, Math.round(width / 46));
  const paddingX = 6;
  const badgeHeight = fontSize + 8;

  // Draw lower-confidence boxes first so highest-confidence labels sit on top.
  const ordered = [...detections].reverse();

  for (const det of ordered) {
    const [rawX1, rawY1, rawX2, rawY2] = det.bbox;
    const x1 = rawX1 * scaleX;
    const y1 = rawY1 * scaleY;
    const boxWidth = Math.max(1, (rawX2 - rawX1) * scaleX);
    const boxHeight = Math.max(1, (rawY2 - rawY1) * scaleY);
    const style = CLASS_STYLES[det.class_name] || DEFAULT_STYLE;

    ctx.fillStyle = style.fill;
    ctx.fillRect(x1, y1, boxWidth, boxHeight);

    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(x1, y1, boxWidth, boxHeight);

    const label = `${det.class_name} ${det.confidence.toFixed(2)}`;
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
    const textWidth = ctx.measureText(label).width;
    const badgeWidth = textWidth + paddingX * 2;

    const badgeX = Math.max(0, Math.min(x1, width - badgeWidth));
    const badgeY = y1 >= badgeHeight + 2 ? y1 - badgeHeight : y1;

    ctx.fillStyle = style.labelBg;
    ctx.fillRect(badgeX, badgeY, badgeWidth, badgeHeight);

    ctx.fillStyle = style.labelText;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, badgeX + paddingX, badgeY + badgeHeight / 2);
  }

  return canvas.toDataURL('image/jpeg', 0.92);
}

/**
 * Runs client-side detection for built-in sample images using precomputed
 * YOLOv8n detections filtered by the active confidence threshold.
 */
export async function runOfflineSampleDetection(sampleKey, confidenceThreshold, imageSrc) {
  const sampleEntry = sampleDetections[sampleKey];
  if (!sampleEntry) {
    throw new Error(`Sample data not found for "${sampleKey}".`);
  }

  const filtered = sampleEntry.detections.filter(
    (det) => det.confidence >= confidenceThreshold
  );

  const classCounts = { pothole: 0, crack: 0, manhole: 0 };
  for (const det of filtered) {
    classCounts[det.class_name] = (classCounts[det.class_name] || 0) + 1;
  }

  const annotatedImage = await renderAnnotatedImage(
    imageSrc || sampleEntry.imagePath,
    sampleEntry,
    filtered
  );

  return {
    status: 'success',
    total_detections: filtered.length,
    class_counts: classCounts,
    detections: filtered,
    annotated_image: annotatedImage,
    source: 'offline-sample',
  };
}
