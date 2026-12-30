import { useMutation, useQueryClient } from '@tanstack/react-query'

import { meQueryKeys } from './key'
import { requestCompleteProfileSetup } from './request'

export function useCompleteProfileSetupMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: requestCompleteProfileSetup,
    // Seeding the cache releases every profile gate instantly, including
    // the one that rendered this page.
    onSuccess: (me) => {
      queryClient.setQueryData(meQueryKeys.me(me.id), me)
    },
  })
}
