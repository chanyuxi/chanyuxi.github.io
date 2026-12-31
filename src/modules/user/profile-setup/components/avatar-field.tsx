import Camera from '~icons/lucide/camera'
import ImagePlus from '~icons/lucide/image-plus'
import RotateCcw from '~icons/lucide/rotate-ccw'
import RotateCw from '~icons/lucide/rotate-cw'
import Trash2 from '~icons/lucide/trash-2'
import { useRef } from 'react'
import AvatarEditor, { type AvatarEditorRef } from 'react-avatar-editor'
import { useTranslation } from 'react-i18next'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useAuth } from '@/contexts/auth'
import { validateImageFile } from '@/libs/image'
import { toast } from '@/libs/toast'

import {
  AVATAR_EDITOR_BORDER,
  AVATAR_EDITOR_SIZE,
  AVATAR_MAX_SCALE,
  AVATAR_MIN_SCALE,
  AVATAR_SOURCE_LIMITS,
} from '../config'

interface AvatarFieldProps {
  disabled: boolean
  editorRef: React.RefObject<AvatarEditorRef | null>
  image: null | string
  onImageChange: (image: null | string) => void
  onImageReady: () => void
  onRotateChange: (rotate: number) => void
  onScaleChange: (scale: number) => void
  rotate: number
  scale: number
}

export function AvatarField({
  disabled,
  editorRef,
  image,
  onImageChange,
  onImageReady,
  onRotateChange,
  onScaleChange,
  rotate,
  scale,
}: AvatarFieldProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)

  const displayName = user?.name.trim() || user?.email || ''
  const initials = displayName.charAt(0).toUpperCase()
  const editorBorderColor = readColorToken('--color-white', 0.7)
  const editorBackdropColor = readColorToken('--dark-elevated', 0.6)

  function handleLoadFailure() {
    onImageChange(null)
    toast('profile.avatarLoadFailed', { immediately: true })
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]

    // Reset so picking the same file again re-triggers the change event.
    event.currentTarget.value = ''

    if (!file) {
      return
    }

    const error = validateImageFile(file, AVATAR_SOURCE_LIMITS)

    if (error) {
      toast(error === 'size' ? 'profile.avatarTooLarge' : 'profile.avatarFormat', { immediately: true })

      return
    }

    onImageChange(URL.createObjectURL(file))
  }

  return (
    <div
      className="flex flex-col items-center gap-4"
      inert={disabled}
    >
      {image
        ? (
            <AvatarEditor
              border={AVATAR_EDITOR_BORDER}
              borderColor={editorBorderColor}
              borderRadius={AVATAR_EDITOR_SIZE / 2}
              color={editorBackdropColor}
              height={AVATAR_EDITOR_SIZE}
              image={image}
              key={image}
              onLoadFailure={handleLoadFailure}
              onLoadSuccess={({ resource }) => {
                if (!resource || resource.naturalWidth * resource.naturalHeight > AVATAR_SOURCE_LIMITS.maxPixels) {
                  handleLoadFailure()

                  return
                }

                onImageReady()
              }}
              ref={editorRef}
              rotate={rotate}
              scale={scale}
              width={AVATAR_EDITOR_SIZE}
            />
          )
        : (
            <Avatar size="xl">
              <AvatarFallback className="bg-secondary/70 text-3xl font-medium text-secondary-foreground backdrop-blur-md dark:bg-secondary/50">
                {initials || '?'}
              </AvatarFallback>
            </Avatar>
          )}

      <input
        accept={AVATAR_SOURCE_LIMITS.mimeTypes.join(',')}
        aria-label={t('profile.photo')}
        className="hidden"
        id="avatar-source"
        onChange={handleFileChange}
        ref={inputRef}
        type="file"
      />

      {image
        ? (
            <div className="flex w-full flex-col items-center gap-4">
              <div className="flex w-48 items-center gap-3">
                <Slider
                  aria-label={t('profile.zoom')}
                  max={AVATAR_MAX_SCALE}
                  min={AVATAR_MIN_SCALE}
                  onValueChange={onScaleChange}
                  step={0.01}
                  value={scale}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  onClick={() => inputRef.current?.click()}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  <ImagePlus
                    aria-hidden="true"
                    data-icon="inline-start"
                  />
                  {t('profile.replace')}
                </Button>
                <Button
                  aria-label={t('profile.rotateLeft')}
                  onClick={() => onRotateChange(rotate - 90)}
                  size="icon-sm"
                  type="button"
                  variant="outline"
                >
                  <RotateCcw aria-hidden="true" />
                </Button>
                <Button
                  aria-label={t('profile.rotateRight')}
                  onClick={() => onRotateChange(rotate + 90)}
                  size="icon-sm"
                  type="button"
                  variant="outline"
                >
                  <RotateCw aria-hidden="true" />
                </Button>
                <Button
                  aria-label={t('profile.remove')}
                  onClick={() => onImageChange(null)}
                  size="icon-sm"
                  type="button"
                  variant="destructive"
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
            </div>
          )
        : (
            <Button
              onClick={() => inputRef.current?.click()}
              type="button"
              variant="outline"
            >
              <Camera
                aria-hidden="true"
                data-icon="inline-start"
              />
              {t('profile.upload')}
            </Button>
          )}
    </div>
  )
}

function readColorToken(name: string, alpha: number): [number, number, number, number] {
  const styles = getComputedStyle(document.documentElement)
  const value = styles.getPropertyValue(name).trim()
  const hex = value.startsWith('#') ? value.slice(1) : ''
  const normalized = hex.length === 3
    ? hex.split('').map(part => part + part).join('')
    : hex
  const blue = Number.parseInt(normalized.slice(4, 6), 16)
  const green = Number.parseInt(normalized.slice(2, 4), 16)
  const red = Number.parseInt(normalized.slice(0, 2), 16)

  if (Number.isNaN(blue) || Number.isNaN(green) || Number.isNaN(red)) {
    throw new Error(`Invalid color token: ${name}`)
  }

  return [red, green, blue, alpha]
}
