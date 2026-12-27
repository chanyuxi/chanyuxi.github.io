import { redirect, replace } from 'react-router'

export function redirectTo(request: Request, destination: string) {
  // Replace a direct visit, but keep the previous page in history on link clicks.
  return new URL(request.url).pathname === window.location.pathname
    ? replace(destination)
    : redirect(destination)
}
