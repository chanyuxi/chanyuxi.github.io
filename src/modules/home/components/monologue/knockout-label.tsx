import { useId } from 'react'

export function KnockoutLabel({ label }: { label: string }) {
  const maskId = useId()

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none block size-full"
      focusable="false"
    >
      <defs>
        <mask
          className="mask-type-luminance"
          id={maskId}
        >
          <rect
            fill="white"
            height="100%"
            width="100%"
          />
          <text
            className="font-serif text-[min(11cqw,1.5rem)] leading-none font-bold"
            dominantBaseline="central"
            fill="black"
            stroke="black"
            strokeWidth="0.5"
            textAnchor="middle"
            x="50%"
            y="50%"
          >
            {label}
          </text>
        </mask>
      </defs>
      <rect
        className="fill-current"
        height="100%"
        mask={`url(#${maskId})`}
        width="100%"
      />
    </svg>
  )
}
