import { useMeQuery } from '@/services/me/queries'

import { ActivitySection } from './components/activity-section'
import { ErrorState } from './components/error-state'
import { LoadingState } from './components/loading-state'
import { ProfileHeader } from './components/profile-header'

export default function UserProfile() {
  const { data: user, isFetching, isPending, refetch } = useMeQuery()

  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className="min-w-0">
          {isPending
            ? <LoadingState />
            : !user
                ? (
                    <ErrorState
                      isFetching={isFetching}
                      onRetry={() => refetch()}
                    />
                  )
                : (
                    <>
                      <ProfileHeader user={user} />
                      <ActivitySection />
                    </>
                  )}
        </div>
      </div>
    </section>
  )
}
