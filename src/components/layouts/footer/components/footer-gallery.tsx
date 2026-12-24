import { Fragment, useState } from 'react'

import { useTheme } from '@/contexts/theme'

import photo1 from '../assets/1.webp'
import photo2 from '../assets/2.webp'
import photo3 from '../assets/3.webp'
import signatureBlack from '../assets/signature-black.webp'
import signatureWhite from '../assets/signature-white.webp'

const footerGallery = [
  {
    className: 'aspect-4/1 w-[80%]',
    focus: 'object-[center_72%]',
    src: photo1,
  },
  {
    className: 'aspect-17/10 w-[34%]',
    focus: 'object-top',
    src: photo2,
  },
  {
    className: 'aspect-13/5 w-[52%]',
    focus: 'object-[center_40%]',
    src: photo3,
  },
]

const seasons = ['春', '夏', '秋', '冬']

export function FooterGallery() {
  const { theme } = useTheme()
  const [activeIndex, setActiveIndex] = useState<null | number>(null)

  function togglePhoto(index: number) {
    setActiveIndex(current => (current === index ? null : index))
  }

  return (
    <div className="@container flex w-full flex-col items-end justify-self-end md:max-w-md md:self-start lg:max-w-2xl">
      <div className="flex w-full flex-col items-end gap-1.5">
        {footerGallery.map((photo, index) => (
          <Fragment key={photo.src}>
            {index === 2 && (
              <div
                aria-label="春夏秋冬"
                className="-my-2 flex aspect-5/1 w-full items-center justify-between font-['Noto_Serif_SC','Songti_SC','SimSun',serif] text-[clamp(1.25rem,11cqw,4rem)] leading-none font-normal text-[#2E2824] select-none md:aspect-auto md:h-20 lg:-my-3 lg:h-28 dark:text-[#DBD3C7]"
                role="img"
              >
                {seasons.map(season => (
                  <span key={season}>{season}</span>
                ))}
              </div>
            )}

            <FooterPhoto
              active={activeIndex === index}
              index={index}
              onToggle={() => {
                togglePhoto(index)
              }}
              photo={photo}
            />
          </Fragment>
        ))}
      </div>

      <img
        alt="Leslie Cheung"
        className="mt-6 h-auto w-27.5 opacity-85 md:w-37.5"
        decoding="async"
        height={1648}
        loading="lazy"
        src={theme === 'dark' ? signatureWhite : signatureBlack}
        width={2512}
      />
    </div>
  )
}

function FooterPhoto({
  active,
  index,
  onToggle,
  photo,
}: {
  active: boolean
  index: number
  onToggle: () => void
  photo: (typeof footerGallery)[number]
}) {
  return (
    <button
      aria-label={`Leslie Cheung photo ${index + 1}`}
      aria-pressed={active}
      className={`group block cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground md:aspect-auto md:h-20 lg:h-28 ${photo.className}`}
      onClick={onToggle}
      type="button"
    >
      <img
        alt=""
        className={`size-full object-cover grayscale transition-[filter,transform] duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:grayscale-0 ${active ? 'grayscale-0' : ''} ${photo.focus}`}
        decoding="async"
        loading="lazy"
        src={photo.src}
      />
    </button>
  )
}
