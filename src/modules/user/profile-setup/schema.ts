import { MAX_PROFILE_BIO_LENGTH } from '@chanyuxi/blog-contracts/profiles'
import { z } from 'zod'

export const bioFormSchema = z.object({
  bio: z
    .string()
    .trim()
    .min(1, 'profile.bioRequired')
    .max(
      MAX_PROFILE_BIO_LENGTH,
      'profile.bioLength',
    ),
})

export type BioFormValues = z.infer<typeof bioFormSchema>
