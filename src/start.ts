import { createStart } from '@tanstack/react-start'
import { createCsrfMiddleware } from '@tanstack/start-client-core'
import { parsePayloadMiddleware } from '@/lib/server/middleware'

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
})

export const startInstance = createStart(() => ({
  requestMiddleware: [parsePayloadMiddleware, csrfMiddleware],
}))