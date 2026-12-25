import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

import { poetryCategories } from '../manifest'
import {
  createPoetryItemVariants,
  createPoetryMediaVariants,
  createPoetryPageVariants,
  poetryHoverTransition,
} from '../motion'

const imagePositions: Record<string, string> = {
  'fair-maiden': 'object-[center_30%]',
  'literati': 'object-[center_55%]',
  'magnificent-land': 'object-[center_40%]',
  'mortal-world': 'object-[center_65%]',
}

export default function PoetryEntrance() {
  const shouldReduceMotion = useReducedMotion()
  const pageVariants = createPoetryPageVariants(shouldReduceMotion)
  const itemVariants = createPoetryItemVariants(shouldReduceMotion)
  const mediaVariants = createPoetryMediaVariants(shouldReduceMotion)

  return (
    <motion.section
      animate="visible"
      className="pt-10 pb-12 md:pt-12 lg:pt-16"
      initial="hidden"
      variants={pageVariants}
    >
      <div className="base-container">
        <div className="flex flex-col gap-4">
          {poetryCategories.map((catalog, index) => {
            return (
              <motion.div
                key={catalog.slug}
                transition={poetryHoverTransition}
                variants={itemVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <Link
                  className="group relative block aspect-8/3 overflow-hidden rounded-none md:aspect-16/3"
                  to={`/poetries/${catalog.slug}`}
                >
                  <motion.img
                    alt=""
                    className={`absolute inset-0 size-full object-cover saturate-[0.8] transition-[scale,filter] duration-600 ease-[ease] motion-safe:group-hover:scale-[1.03] group-hover:saturate-100 ${imagePositions[catalog.slug] ?? 'object-center'}`}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    sizes="(min-width: 1280px) 1040px, (min-width: 1024px) 800px, 100vw"
                    src={catalog.image}
                    srcSet={catalog.imageSrcSet}
                    variants={mediaVariants}
                  />
                  <div className="absolute inset-0 bg-linear-to-br from-black/40 via-black/15 to-black/45 transition duration-700 group-hover:from-black/30 group-hover:via-black/8 group-hover:to-black/30" />
                  <div className="absolute inset-0 bg-white/0 transition duration-700 group-hover:bg-white/5" />

                  <div className="absolute inset-0 flex items-center justify-center px-6 text-white">
                    <h2 className="font-poetry text-4xl leading-none tracking-wide text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                      {catalog.title}
                    </h2>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
