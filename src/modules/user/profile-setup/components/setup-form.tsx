import { MAX_PROFILE_BIO_LENGTH } from '@chanyuxi/blog-contracts/profiles'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useAvatarEditor } from 'react-avatar-editor'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { canvasToImageDataUrl } from '@/libs/image'
import { useCompleteProfileSetupMutation } from '@/services/me/mutations'

import {
  AVATAR_EXPORT,
  AVATAR_MAX_SCALE,
  AVATAR_MIN_SCALE,
} from '../config'
import { bioFormSchema, type BioFormValues } from '../schema'

import { AvatarField } from './avatar-field'

interface SetupFormProps {
  returnTo: string
}

export function SetupForm({ returnTo }: SetupFormProps) {
  const { t } = useTranslation()
  const editor = useAvatarEditor()
  const navigate = useNavigate()
  const mutation = useCompleteProfileSetupMutation()
  const [image, setImage] = useState<null | string>(null)
  const [isLoadingImage, setIsLoadingImage] = useState(false)
  const [rotate, setRotate] = useState(0)
  const [scale, setScale] = useState(1)

  const {
    clearErrors,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setError,
  } = useForm<BioFormValues>({
    defaultValues: { bio: '' },
    mode: 'onBlur',
    resolver: zodResolver(bioFormSchema),
  })

  const busy = isSubmitting || mutation.isPending

  // Revoke the previous object URL whenever the source image is replaced
  // or unmounted.
  useEffect(() => {
    return () => {
      if (image) {
        URL.revokeObjectURL(image)
      }
    }
  }, [image])

  function handleImageChange(nextImage: null | string) {
    clearErrors('root.server')
    setImage(nextImage)
    setIsLoadingImage(nextImage !== null)
    setRotate(0)
    setScale(1)
  }

  function handleScaleChange(nextScale: number) {
    setScale(Math.min(AVATAR_MAX_SCALE, Math.max(AVATAR_MIN_SCALE, nextScale)))
  }

  function handleRotateChange(nextRotate: number) {
    setRotate(((nextRotate % 360) + 360) % 360)
  }

  async function onSubmit(values: BioFormValues) {
    if (isLoadingImage || busy) return

    clearErrors('root.server')

    let avatar: string | undefined

    if (image) {
      try {
        const canvas = editor.getImageScaledToCanvas()

        if (!canvas) throw new Error('The avatar is not ready')
        avatar = await canvasToImageDataUrl(canvas, AVATAR_EXPORT)
      }
      catch {
        setError('root.server', { message: 'profile.avatarLoadFailed' })

        return
      }
    }

    mutation.mutate({ avatar, bio: values.bio }, {
      onError: () => {
        setError('root.server', {
          message: 'profile.profileSaveFailed',
        })
      },
      onSuccess: () => {
        navigate(returnTo, { replace: true })
      },
    })
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-8">
        <AvatarField
          disabled={busy || isLoadingImage}
          editorRef={editor.ref}
          image={image}
          onImageChange={handleImageChange}
          onImageReady={() => setIsLoadingImage(false)}
          onRotateChange={handleRotateChange}
          onScaleChange={handleScaleChange}
          rotate={rotate}
          scale={scale}
        />

        <FieldGroup>
          <Field data-invalid={Boolean(errors.bio)}>
            <FieldLabel
              className="text-center"
              htmlFor="setup-bio"
            >
              {t('profile.bio')}
            </FieldLabel>
            <Textarea
              {...register('bio')}
              aria-describedby={errors.bio ? 'setup-bio-error' : undefined}
              aria-invalid={Boolean(errors.bio)}
              disabled={busy}
              id="setup-bio"
              maxLength={MAX_PROFILE_BIO_LENGTH}
              placeholder={t('profile.bioHint')}
            />
            <FieldError
              className="text-center"
              errors={[errors.bio]}
              id="setup-bio-error"
            />
          </Field>
        </FieldGroup>

        <FieldError
          className="text-center leading-5"
          errors={[errors.root?.server]}
        />

        <Button
          className="w-full"
          disabled={isLoadingImage}
          loading={busy}
          size="lg"
          type="submit"
        >
          {t('profile.finish')}
        </Button>
      </div>
    </form>
  )
}
