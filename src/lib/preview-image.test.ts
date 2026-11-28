import { describe, expect, it } from 'vitest'
import englishPage from '../../en/index.html?raw'
import portuguesePage from '../../index.html?raw'

const publicImages = Object.keys(import.meta.glob('/public/*.jpg'))
const PREVIEW_URL = /https:\/\/petland\.plovatto\.dev\/(og-image[\w-]*\.jpg)/g

const previewImages = (page: string) => [
  ...new Set(Array.from(page.matchAll(PREVIEW_URL), (match) => match[1])),
]

describe('social preview image', () => {
  it.each([
    ['Portuguese', portuguesePage, 'og-image.jpg'],
    ['English', englishPage, 'og-image-en.jpg'],
  ])('points the %s page to its own existing image', (_language, page, image) => {
    expect(previewImages(page)).toEqual([image])
    expect(publicImages).toContain(`/public/${image}`)
  })
})
