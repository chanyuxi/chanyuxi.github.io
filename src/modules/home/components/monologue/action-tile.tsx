import type { MonologueAction } from './content'

import { Link } from 'react-router'

import { KnockoutLabel } from './knockout-label'

const tileClass = '@container block h-10 w-full rounded-none text-ink dark:text-warm-white'
const linkClass = tileClass + ' no-underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary motion-safe:transition-transform motion-safe:duration-200'

export function ActionTile({ action }: { action: MonologueAction }) {
  const artwork = <KnockoutLabel label={action.label} />

  switch (action.kind) {
    case 'external':
      return (
        <a
          aria-label={action.label}
          className={linkClass}
          href={action.href}
          rel="noreferrer"
          target="_blank"
        >
          {artwork}
        </a>
      )
    case 'internal':
      return (
        <Link
          aria-label={action.label}
          className={linkClass}
          to={action.href}
        >
          {artwork}
        </Link>
      )
    case 'unavailable':
      return (
        <button
          aria-label={action.label}
          className={tileClass}
          disabled
          type="button"
        >
          {artwork}
        </button>
      )
  }
}
