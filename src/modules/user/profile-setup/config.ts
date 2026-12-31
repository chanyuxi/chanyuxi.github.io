import { MAX_PROFILE_AVATAR_BYTES, PROFILE_AVATAR_MIME_TYPES } from '@chanyuxi/blog-contracts/profiles'

export const AVATAR_SOURCE_LIMITS = {
  maxBytes: 8 * 1024 * 1024,
  maxPixels: 32_000_000,
  mimeTypes: PROFILE_AVATAR_MIME_TYPES,
}

export const AVATAR_EXPORT = {
  maxBytes: Math.min(MAX_PROFILE_AVATAR_BYTES, 256 * 1024),
  quality: 0.9,
}

// Fixed circular crop frame. 208 + 2 x 20 border = 248px of canvas, which
// fits a 320px viewport with the setup card's mobile padding, and the
// export still covers every avatar display size up to 2x retina.
export const AVATAR_EDITOR_BORDER = 20
export const AVATAR_EDITOR_SIZE = 208

export const AVATAR_MIN_SCALE = 1
export const AVATAR_MAX_SCALE = 3
