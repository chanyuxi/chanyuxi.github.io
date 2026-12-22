import { I18nextProvider } from 'react-i18next'
import { Outlet, useMatch } from 'react-router'

import Footer from '@/components/layouts/footer'
import Header from '@/components/layouts/header'
import Layout from '@/components/layouts/layout'
import { i18n, poetryI18n } from '@/libs/i18n'
import { Toaster } from '@/libs/toast'

import { RouteMetadata, useIsFooterHidden } from './route-metadata'
import { ScrollToTop } from './scroll-to-top'

export function RootLayout() {
  const isPoetry = useMatch('/poetries/*')
  const isFooterHidden = useIsFooterHidden()

  return (
    <I18nextProvider i18n={isPoetry ? poetryI18n : i18n}>
      <Layout>
        <RouteMetadata />
        <ScrollToTop />
        <Header />
        <div className="flex-1">
          <Outlet />
        </div>
        {isFooterHidden ? null : <Footer />}
      </Layout>
      <Toaster />
    </I18nextProvider>
  )
}
