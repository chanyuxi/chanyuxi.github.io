import LanguagePicker from '@/components/common/language-picker'
import { APP_VERSION } from '@/constants/app'

import { FooterGallery } from './components/footer-gallery'
import { FooterNav } from './components/footer-nav'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="overflow-hidden bg-canvas-soft transition-colors duration-300 dark:bg-dark-elevated">
      <div className="base-container pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-36">
        <div className="flex flex-col gap-12">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <FooterNav />
            <FooterGallery />
          </div>

          <div className="flex flex-col items-start gap-1.5 text-xs text-muted-soft tabular-nums md:gap-3 dark:text-muted-foreground/60">
            <p
              className="text-balance"
              lang="en"
            >
              {`© ${currentYear} CHANYUXI · All rights reserved`}
            </p>
            <LanguagePicker placement="footer" />
            <span lang="en">{`Version ${APP_VERSION}`}</span>
            <span>Thank you, Leslie, for all the songs you left us, we are still listening</span>
            <span>
              <a
                href="https://beian.miit.gov.cn/"
                rel="noopener noreferrer"
                target="_blank"
              >
                粤ICP备2026220650号
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
