/**
 * CachedImage — Drop-in replacement for React Native's Image component.
 *
 * Uses expo-image under the hood which provides:
 * - Automatic disk + memory caching (images cached permanently)
 * - Smooth placeholder/transition animations
 * - WebP, AVIF, SVG support
 * - Progressive loading (blurhash placeholder)
 * - Much faster than React Native's default Image
 *
 * Usage:
 *   <CachedImage
 *     source={{ uri: 'https://example.com/image.jpg' }}
 *     style={{ width: 200, height: 200 }}
 *     placeholder={blurhash}
 *   />
 */
import React, { memo } from 'react';
import { Image, ImageProps } from 'expo-image';
import { StyleProp, ImageStyle } from 'react-native';

interface CachedImageProps extends Omit<ImageProps, 'source'> {
  source: { uri: string } | number; // Remote URL or local require()
  style?: StyleProp<ImageStyle>;
  placeholder?: string; // Blurhash string for placeholder
  priority?: 'low' | 'normal' | 'high';
}

/**
 * Cached image component with disk caching and smooth transitions.
 * Memoized to prevent unnecessary re-renders.
 */
const CachedImage = memo(function CachedImage({
  source,
  style,
  placeholder,
  priority = 'normal',
  ...rest
}: CachedImageProps) {
  return (
    <Image
      source={source}
      style={style}
      placeholder={placeholder}
      transition={200} // 200ms fade-in transition
      cachePolicy="disk" // Cache to disk for offline access
      priority={priority}
      recyclingKey={typeof source === 'object' ? source.uri : undefined}
      {...rest}
    />
  );
});

export default CachedImage;

/**
 * Utility: Prefetch images to disk cache.
 * Call this to pre-warm the image cache for upcoming screens.
 *
 * Usage:
 *   prefetchImages(['https://example.com/img1.jpg', 'https://example.com/img2.jpg']);
 */
export async function prefetchImages(urls: string[]): Promise<void> {
  try {
    await Promise.allSettled(
      urls.map((url) => Image.prefetch(url))
    );
  } catch {
    // Best effort
  }
}

/**
 * Utility: Clear the expo-image disk cache.
 * Useful in settings for "Clear Cache" functionality.
 */
export async function clearImageCache(): Promise<void> {
  try {
    await Image.clearDiskCache();
    await Image.clearMemoryCache();
  } catch {
    // Best effort
  }
}
