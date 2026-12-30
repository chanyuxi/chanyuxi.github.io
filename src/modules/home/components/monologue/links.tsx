import { ActionTile } from './action-tile'
import { monologueActions } from './content'

export function MonologueLinks() {
  return (
    <ul
      aria-label="Site links"
      className="mt-12 grid w-full grid-cols-3 gap-2 min-[769px]:mt-20 min-[769px]:w-[calc(42%+6vw)] min-[769px]:gap-3"
    >
      {monologueActions.map(action => (
        <li key={action.label}>
          <ActionTile action={action} />
        </li>
      ))}
    </ul>
  )
}
