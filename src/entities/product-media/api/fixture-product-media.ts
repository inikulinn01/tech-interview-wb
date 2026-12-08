export interface MediaPhoto {
  id: string
  previewUrl: string
}

export interface ProductMedia {
  photos: readonly MediaPhoto[]
  hasVideo: boolean
}

export class FixtureMediaError extends Error {
  constructor(readonly code: 'not-found' | 'source-unavailable') {
    super(code)
  }
}

const testPreview = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const photos = ['1', '2', '3'].map((id) => ({ id, previewUrl: testPreview }))

const fixtures = new Map<string, ProductMedia>([
  ['604174866', { photos, hasVideo: true }],
  ['100002', { photos: photos.slice(0, 2), hasVideo: false }],
  ['100003', { photos: [], hasVideo: false }],
  ['100004', { photos, hasVideo: false }],
])

let temporaryFailurePending = true

function waitForFixture(signal: AbortSignal): Promise<void> {
  signal.throwIfAborted()

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve()
    }, 450)

    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }

    signal.addEventListener('abort', abort, { once: true })
  })
}

export async function getFixtureProductMedia(article: string, signal: AbortSignal): Promise<ProductMedia> {
  await waitForFixture(signal)
  signal.throwIfAborted()

  if (article === '100004' && temporaryFailurePending) {
    temporaryFailurePending = false
    throw new FixtureMediaError('source-unavailable')
  }

  const media = fixtures.get(article)

  if (!media) {
    throw new FixtureMediaError('not-found')
  }

  return media
}
