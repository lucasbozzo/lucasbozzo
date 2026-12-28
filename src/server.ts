import handler, { createServerEntry } from '@tanstack/react-start/server-entry'

import { paraglideMiddleware } from './paraglide/server.js'

export default createServerEntry({
  /**
   * Answers in the language of the URL. The router gets the original request, not the one that the
   * middleware offers, because it removes the language from the URL itself.
   */
  fetch(request, options) {
    return paraglideMiddleware(request, () => handler.fetch(request, options))
  },
})
