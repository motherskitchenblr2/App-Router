import { createMiddleware } from '@tanstack/start-client-core'

export const parsePayloadMiddleware = createMiddleware().server(async ({
  request,
  handlerType,
  next,
}) => {
  if (handlerType !== 'serverFn') {
    return next()
  }

  const contentType = request.headers.get('Content-Type') ?? ''

  try {
    if (contentType.includes('application/json')) {
      await request.json()
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      await request.formData()
    }
  } catch {
    return new Response('Bad Request', { status: 400 })
  }

  return next()
})