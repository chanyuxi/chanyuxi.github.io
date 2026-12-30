import { useParams } from 'react-router'

import { usePostQuery } from '@/services/posts/queries'

import { PostContent } from '../components/post-content'

import { PostActions } from './components/post-actions'
import { PostComments } from './components/post-comments'
import { PostDetailError } from './components/post-detail-error'
import { PostDetailLoading } from './components/post-detail-loading'
import { PostHeader } from './components/post-header'
import { PostNavigation } from './components/post-navigation'

export default function PostDetail() {
  const { id = '' } = useParams()
  const query = usePostQuery(id)
  const post = query.isSuccess ? query.data : undefined

  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className="max-w-[70ch] min-w-0">
          <PostNavigation post={post} />

          {query.isPending && <PostDetailLoading />}
          {query.isError && (
            <PostDetailError
              error={query.error}
              onRetry={() => query.refetch()}
            />
          )}

          {post && (
            <>
              <PostHeader post={post} />
              <PostContent
                className="mt-7 sm:mt-8"
                content={post.content}
              />
              <PostActions
                commentCount={post.commentCount}
                likeCount={post.likeCount}
                postId={post.id}
              />
              <PostComments
                commentCount={post.commentCount}
                key={post.id}
                postId={post.id}
              />
            </>
          )}
        </div>
      </div>
    </section>
  )
}
