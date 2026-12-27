import { useMutation, useQueryClient } from '@tanstack/react-query'

import { authQueryKeys } from './key'
import { requestCompleteProfileSetup } from './request'

export function useCompleteProfileSetupMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: requestCompleteProfileSetup,
    // Seeding the cache releases every profile gate instantly, including
    // the one that rendered this page.
    onSuccess: (me) => {
      queryClient.setQueryData(authQueryKeys.me(me.id), me)
    },
  })
}
