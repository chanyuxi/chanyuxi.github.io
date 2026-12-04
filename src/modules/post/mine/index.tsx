import Plus from '~icons/lucide/plus'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'

import { MyPostArchive } from '../components/my-post-archive'

export default function MyPosts() {
  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className="min-w-0">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
            <h1 className="font-serif text-4xl leading-tight tracking-section text-ink sm:text-5xl dark:text-stone-50">
              My posts
            </h1>
            <Link className={buttonVariants()} to="/post/editor">
              <Plus aria-hidden="true" className="size-4" />
              Write a post
            </Link>
          </header>
          <MyPostArchive />
        </div>
      </div>
    </section>
  )
}
