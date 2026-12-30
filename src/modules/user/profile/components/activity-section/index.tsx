import { Tabs } from '@base-ui/react/tabs'
import { useTranslation } from 'react-i18next'

import { MyPostArchive } from '@/modules/post/components/my-post-archive'

export function ActivitySection() {
  const { t } = useTranslation()
  const activityTabs = [
    { id: 'posts', label: t('posts.title') },
    { description: t('profile.commentHint'), id: 'comments', label: t('profile.comments') },
    { description: t('profile.savedHint'), id: 'collections', label: t('profile.collections') },
  ] as const

  return (
    <section
      aria-label={t('profile.activity')}
      className="mt-8 sm:mt-10"
    >
      <Tabs.Root defaultValue="posts">
        <Tabs.List
          activateOnFocus
          aria-label={t('profile.profileActivity')}
          className="flex flex-wrap gap-x-6"
        >
          {activityTabs.map(tab => (
            <Tabs.Tab
              className="inline-flex min-h-11 cursor-pointer items-center border-b-2 border-transparent text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-muted-foreground data-active:border-primary data-active:font-medium data-active:text-primary"
              key={tab.id}
              value={tab.id}
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {activityTabs.map(tab => (
          <Tabs.Panel
            className="mt-4 focus-visible:outline-2 focus-visible:outline-muted-foreground"
            key={tab.id}
            value={tab.id}
          >
            {tab.id === 'posts'
              ? (
                  <MyPostArchive
                    showWriteAction
                    truncateDescriptions
                  />
                )
              : (
                  <div className="py-6">
                    <h2 className="font-serif text-xl text-ink dark:text-stone-50">{tab.id === 'comments' ? t('profile.noComments') : t('profile.noCollections')}</h2>
                    <p className="mt-2 text-sm text-foreground/80">{tab.description}</p>
                  </div>
                )}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </section>
  )
}
