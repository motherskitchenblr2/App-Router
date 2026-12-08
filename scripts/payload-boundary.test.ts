import { test, describe } from 'node:test'
import { strictEqual } from 'node:assert'
import { parsePayloadMiddleware } from '../src/lib/server/middleware.ts'

function createMockJsonRequest(body, contentType = 'application/json') {
  const encoder = new TextEncoder()
  let bodyStream = null
  if (body !== undefined) {
    bodyStream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(JSON.stringify(body)))
        controller.close()
      },
    })
  }
  return new Request('http://localhost/server-fn/test', {
    method: 'POST',
    headers: { 'Content-Type': contentType },
    body: bodyStream,
    duplex: 'half',
  })
}

function createMockJsonRequestWithString(bodyString, contentType = 'application/json') {
  return new Request('http://localhost/server-fn/test', {
    method: 'POST',
    headers: { 'Content-Type': contentType },
    body: bodyString,
    duplex: 'half',
  })
}

function createMockFormDataRequest(formData) {
  return new Request('http://localhost/server-fn/test', {
    method: 'POST',
    body: formData,
    duplex: 'half',
  })
}

function createMockUrlEncodedRequest(bodyString) {
  return new Request('http://localhost/server-fn/test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: bodyString,
    duplex: 'half',
  })
}

describe('parsePayloadMiddleware', () => {
  test('returns 400 for malformed JSON', async () => {
    const request = createMockJsonRequestWithString('{ invalid json }', 'application/json')
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 400)
    strictEqual(await response.text(), 'Bad Request')
  })

  test('passes through valid JSON', async () => {
    const request = createMockJsonRequest({ foo: 'bar' }, 'application/json')
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 200)
    strictEqual(await response.text(), 'OK')
  })

  test('returns 400 for malformed FormData', async () => {
    const request = createMockJsonRequestWithString('not form data', 'multipart/form-data')
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 400)
    strictEqual(await response.text(), 'Bad Request')
  })

  test('passes through valid FormData', async () => {
    const formData = new FormData()
    formData.append('field', 'value')
    const request = createMockFormDataRequest(formData)
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 200)
    strictEqual(await response.text(), 'OK')
  })

  test('skips parsing for non-serverFn handlers', async () => {
    const request = createMockJsonRequestWithString('{ invalid json }', 'application/json')
    const ctx = {
      request,
      handlerType: 'router',
      pathname: '/some-page',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 200)
    strictEqual(await response.text(), 'OK')
  })

  test('skips parsing for GET requests without body', async () => {
    const request = new Request('http://localhost/server-fn/test', {
      method: 'GET',
      headers: {},
    })
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 200)
    strictEqual(await response.text(), 'OK')
  })

  test('passes through valid application/x-www-form-urlencoded', async () => {
    const request = createMockUrlEncodedRequest('valid=form&data=here')
    const ctx = {
      request,
      handlerType: 'serverFn',
      pathname: '/server-fn/test',
      context: {},
      next: async () => new Response('OK', { status: 200 }),
    }

    const response = await parsePayloadMiddleware(ctx)
    strictEqual(response.status, 200)
    strictEqual(await response.text(), 'OK')
  })
})