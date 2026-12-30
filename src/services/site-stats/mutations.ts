import { useMutation } from '@tanstack/react-query'
import { useEffect } from 'react'

import { siteLikesMutationKeys } from './key'
import { requestIncrementSiteLikes, requestRecordSiteVisit } from './request'

const VISIT_INTERVAL_MS = 60_000
let lastVisit:
  | { at: number, result: ReturnType<typeof requestRecordSiteVisit> }
  | undefined

export function useIncrementSiteLikesMutation() {
  return useMutation({
    mutationFn: requestIncrementSiteLikes,
    mutationKey: siteLikesMutationKeys.increment(),
  })
}

export function useRecordSiteVisit() {
  const { data, mutate } = useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: recordVisitIfDue,
    retry: false,
  })

  useEffect(() => {
    mutate()
  }, [mutate])

  return data
}

// Reuse the view total across quick remounts, including an in-flight write.
function recordVisitIfDue() {
  const now = Date.now()

  if (!lastVisit || now - lastVisit.at >= VISIT_INTERVAL_MS) {
    lastVisit = { at: now, result: requestRecordSiteVisit() }
  }

  return lastVisit.result
}
