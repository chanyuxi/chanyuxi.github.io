import type { ComponentProps } from 'react'

import { Link, useLocation } from 'react-router'

type PostSignInLinkProps = Omit<ComponentProps<typeof Link>, 'state' | 'to'>

export function PostSignInLink(props: PostSignInLinkProps) {
  const { hash, pathname, search } = useLocation()

  return (
    <Link
      {...props}
      state={{ from: { hash, pathname, search } }}
      to="/auth"
    />
  )
}
