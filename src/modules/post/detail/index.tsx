import { useParams } from 'react-router'

import { usePostQuery } from '@/services/posts/queries'

import { PostContent } from '../components/post-content'

import { PostActions } from './components/post-actions'
import { PostComments } from './components/post-comments'
import { CommentComposerSheet } from './components/post-comments/comment-composer-sheet'
import { PostDetailError } from './components/post-detail-error'
import { PostDetailLoading } from './components/post-detail-loading'
import { PostHeader } from './components/post-header'
import { PostNavigation } from './components/post-navigation'

const readingWidth = 'max-w-[70ch]'

export default function PostDetail() {
  const { id = '' } = useParams()
  const query = usePostQuery(id)
  const post = query.isSuccess ? query.data : undefined

  return (
    <section className="min-h-page section-spacing">
      <div className="base-container">
        <div className={`${readingWidth} min-w-0`}>
          <PostNavigation post={post} />

          {query.isPending && <PostDetailLoading />}
          {query.isError && (
            <PostDetailError
              error={query.error}
              onRetry={() => query.refetch()}
            />
          )}

          {post && (
            <CommentComposerSheet
              className={readingWidth}
              key={post.id}
              postId={post.id}
            >
              <PostHeader post={post} />
              <PostContent
                className="mt-8 sm:mt-10"
                content={post.content}
              />
              <PostActions
                commentCount={post.commentCount}
                likeCount={post.likeCount}
                postId={post.id}
                preview={post}
              />
              <PostComments postId={post.id} />
            </CommentComposerSheet>
          )}
        </div>
      </div>
    </section>
  )
}
