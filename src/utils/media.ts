import type { SyntheticEvent } from 'react'

/** Marks an image's skeleton container loaded on both success and failure so shimmer never hangs indefinitely. */
export const markImageLoaded = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.parentElement?.classList.add('image-loaded')
}

export const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.parentElement?.classList.add('image-loaded', 'image-fallback')
  event.currentTarget.style.opacity = '0'
}
