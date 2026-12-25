import { Outlet } from 'react-router'

import ZeoSevenFont from '@/components/common/zeoseven-font'

export default function Poetries() {
  return (
    <>
      <ZeoSevenFont name="poetry" />
      <Outlet />
    </>
  )
}
