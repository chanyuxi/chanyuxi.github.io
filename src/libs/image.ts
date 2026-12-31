interface ImageFileLimits {
  maxBytes: number
  mimeTypes: readonly string[]
}

/** Browsers without a WebP encoder fall back to PNG. Check the actual blob before base64 encoding. */
export async function canvasToImageDataUrl(
  canvas: HTMLCanvasElement,
  options: { maxBytes: number, quality: number },
): Promise<string> {
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/webp', options.quality)
  })

  if (!blob?.size || blob.size > options.maxBytes || !['image/png', 'image/webp'].includes(blob.type)) {
    throw new Error('Could not export an image within the upload limit')
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export function validateImageFile(file: File, limits: ImageFileLimits) {
  if (!file.size || !limits.mimeTypes.includes(file.type)) return 'format'

  if (file.size > limits.maxBytes) return 'size'
}
