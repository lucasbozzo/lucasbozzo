import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, ScriptOnce, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'

import { ThemeToggle } from '#/components/ThemeToggle'
import { themeScript } from '#/lib/theme'
import { getLocale } from '#/paraglide/runtime'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  /**
   * Other redirect strategies are possible.
   * @see https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#offline-redirect
   */
  beforeLoad: async () => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', getLocale())
    }
  },

  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Lucas Bozzo',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: interLatin,
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <ScriptOnce>{themeScript}</ScriptOnce>
        <HeadContent />
      </head>
      <body>
        <div className="mx-auto box-content flex min-h-dvh max-w-page flex-col px-8">
          <header className="flex items-center justify-between pt-8">
            <h1 className="font-medium">Lucas Bozzo</h1>
            <ThemeToggle />
          </header>
          {children}
        </div>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
