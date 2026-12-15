import { createStart } from '@tanstack/react-start'
import { createCsrfMiddleware, createMiddleware } from '@tanstack/start-client-core'

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
})

// Inline payload parse check: rejects malformed JSON/FormData with 400 before handler runs.
// ponytail: no separate middleware file needed for 15 lines.
const parsePayloadMiddleware = createMiddleware().server(async ({ request, handlerType, next }: any) => {
  if (handlerType !== 'serverFn') return next()
  const contentType = request.headers.get('Content-Type') ?? ''
  try {
    if (contentType.includes('application/json')) await request.json()
    else if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) await request.formData()
  } catch {
    return new Response('Bad Request', { status: 400 })
  }
  return next()
})

export const startInstance = createStart(() => ({
  requestMiddleware: [parsePayloadMiddleware, csrfMiddleware],
}))
