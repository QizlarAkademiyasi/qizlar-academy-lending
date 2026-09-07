const YOUTUBE_THUMB_QUALITIES = ['maxresdefault.jpg', 'sddefault.jpg', 'hqdefault.jpg'] as const;

/** YouTube thumbnail URL — eng yuqori sifatdan boshlab. */
export function youtubeThumbnailUrl(
  youtubeId: string,
  quality: (typeof YOUTUBE_THUMB_QUALITIES)[number] = 'maxresdefault.jpg',
): string {
  return `https://i.ytimg.com/vi/${youtubeId}/${quality}`;
}

/** maxresdefault bo‘lmasa sddefault → hqdefault ga tushadi. */
export function fallbackYoutubeThumbnail(
  img: HTMLImageElement,
  youtubeId: string,
): void {
  const current = Number(img.dataset.thumbQuality ?? 0);
  const next = current + 1;
  if (next >= YOUTUBE_THUMB_QUALITIES.length) return;
  img.dataset.thumbQuality = String(next);
  img.src = youtubeThumbnailUrl(youtubeId, YOUTUBE_THUMB_QUALITIES[next]);
}

export function youtubeThumbnailSrcSet(youtubeId: string): string {
  return [
    `${youtubeThumbnailUrl(youtubeId, 'hqdefault.jpg')} 480w`,
    `${youtubeThumbnailUrl(youtubeId, 'sddefault.jpg')} 640w`,
    `${youtubeThumbnailUrl(youtubeId, 'maxresdefault.jpg')} 1280w`,
  ].join(', ');
}
