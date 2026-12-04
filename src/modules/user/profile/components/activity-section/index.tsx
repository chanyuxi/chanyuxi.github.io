import { Tabs } from '@base-ui/react/tabs'

import { MyPostArchive } from '@/modules/post/components/my-post-archive'

const activityTabs = [
  { id: 'posts', label: 'Posts' },
  { description: 'Comments you leave will appear here.', id: 'comments', label: 'Comments' },
  { description: 'Saved items will appear here.', id: 'collections', label: 'Collections' },
] as const

export function ActivitySection() {
  return (
    <section aria-label="Activity" className="mt-8 sm:mt-10">
      <Tabs.Root defaultValue="posts">
        <Tabs.List activateOnFocus aria-label="Profile activity" className="flex flex-wrap gap-x-6">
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
          <Tabs.Panel className="focus-visible:outline-2 focus-visible:outline-muted-foreground" key={tab.id} value={tab.id}>
            {tab.id === 'posts'
              ? <MyPostArchive showWriteAction truncateDescriptions />
              : (
                  <div className="border-t border-hairline py-6">
                    <h2 className="font-serif text-xl text-ink dark:text-stone-50">{`No ${tab.label.toLowerCase()} yet`}</h2>
                    <p className="mt-2 text-sm text-foreground/80">{tab.description}</p>
                  </div>
                )}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </section>
  )
}
