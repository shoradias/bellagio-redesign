// Все фото из src/assets/photos (оригиналы — assets/photos/original, источник — docs/SOURCES.md, раздел 6).
// Astro сам сжимает их при сборке.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export function photo(name: string): ImageMetadata {
  const key = `../assets/photos/${name}`;
  if (!files[key]) throw new Error(`Нет фото ${name}`);
  return files[key].default;
}
