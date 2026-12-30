import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { HelmetProvider } from 'react-helmet-async'

import ZeoSevenFont from '@/components/common/zeoseven-font'
import { AuthProvider } from '@/contexts/auth'
import { ThemeProvider } from '@/contexts/theme'
import RouterRender from '@/router'

import { TooltipProvider } from './components/ui/tooltip'

export default function App() {
  return (
    <HelmetProvider>
      <ZeoSevenFont name="body" />
      <ZeoSevenFont name="title" />

      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <RouterRender />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>

      {import.meta.env.VITE_ENABLE_VERCEL_ANALYTICS === 'true' && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
    </HelmetProvider>
  )
}
