import type { LoaderFunctionArgs } from 'react-router'

import { motion, useReducedMotion } from 'motion/react'
import { Link, useLoaderData } from 'react-router'

import { redirectTo } from '@/router/redirect'

import { getPoetryCatalog } from '../manifest'
import {
  createPoetryItemVariants,
  createPoetryPageVariants,
  poetryHoverTransition,
} from '../motion'

export function loader({ params, request }: LoaderFunctionArgs) {
  const poetryCatalog = getPoetryCatalog(params.catalog ?? '')

  if (!poetryCatalog) {
    throw redirectTo(request, '/poetries/entrance')
  }

  return poetryCatalog
}

export default function PoetryCatalog() {
  const poetryCatalog = useLoaderData<typeof loader>()
  const shouldReduceMotion = useReducedMotion()
  const pageVariants = createPoetryPageVariants(shouldReduceMotion)
  const itemVariants = createPoetryItemVariants(shouldReduceMotion)

  return (
    <motion.section
      animate="visible"
      className="py-10 md:py-12 lg:py-16"
      initial="hidden"
      variants={pageVariants}
    >
      <div className="base-container max-w-4xl">
        <motion.header
          className="my-8 pb-8 text-center"
          variants={itemVariants}
        >
          <h1 className="font-poetry text-3xl tracking-wide sm:text-4xl">
            {poetryCatalog.title}
          </h1>
        </motion.header>

        {poetryCatalog.posts.length > 0
          ? (
              <div className="flex flex-col">
                {poetryCatalog.posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    transition={poetryHoverTransition}
                    variants={itemVariants}
                    whileHover={shouldReduceMotion ? undefined : { x: 6 }}
                  >
                    <Link
                      className="group block py-5 font-poetry sm:py-6"
                      to={post.routePath}
                    >
                      <div className="flex items-start justify-between gap-5">
                        <div className="min-w-0">
                          <div className="text-2xl font-medium transition-colors duration-500 group-hover:text-muted-foreground dark:group-hover:text-stone-300">
                            {post.title}
                          </div>
                          {post.description
                            ? (
                                <div className="mt-2 text-black/50 transition-colors duration-500 group-hover:text-black/70 dark:text-white/50 dark:group-hover:text-white/70">
                                  {post.description}
                                </div>
                              )
                            : null}
                        </div>
                        <span className="pt-1 font-sans text-xs text-black/25 uppercase dark:text-white/25">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )
          : (
              <motion.div
                className="py-16 text-center text-sm text-zinc-500 dark:text-zinc-400"
                variants={itemVariants}
              >
                暂无诗词。
              </motion.div>
            )}
      </div>
    </motion.section>
  )
}
