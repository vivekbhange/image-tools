// File names and formats.

export const FORMATS = {
  jpeg: { ext: 'jpg', mime: 'image/jpeg', label: 'JPG', alpha: false },
  png: { ext: 'png', mime: 'image/png', label: 'PNG', alpha: true },
  webp: { ext: 'webp', mime: 'image/webp', label: 'WebP', alpha: true },
  avif: { ext: 'avif', mime: 'image/avif', label: 'AVIF', alpha: true },
};

export const baseName = (name) => String(name || 'image')
  .replace(/\.[a-z0-9]{2,5}$/i, '')
  .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-')
  .replace(/\s+/g, ' ').trim().slice(0, 80) || 'image';

/** "holiday.HEIC" + jpeg + "converted" → "holiday-converted.jpg". Suffix is optional. */
export function outName(original, format, suffix = '') {
  const ext = FORMATS[format]?.ext || format;
  return `${baseName(original)}${suffix ? '-' + suffix : ''}.${ext}`;
}

/**
 * Makes names unique within one batch: photo.jpg, photo-2.jpg, photo-3.jpg. A number that would give a
 * name another file already has is skipped, because the ZIP keeps only one file per name.
 */
export function uniqueNames(names) {
  const taken = new Set(names.map((n) => n.toLowerCase()));
  const used = new Set();
  return names.map((n) => {
    let name = n;
    if (used.has(n.toLowerCase())) {
      for (let c = 2; taken.has(name.toLowerCase()); c++) name = n.replace(/(\.[^.]+)?$/, `-${c}$1`);
      taken.add(name.toLowerCase());
    }
    used.add(name.toLowerCase());
    return name;
  });
}

export const formatBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(n < 10485760 ? 1 : 0)} MB`);
