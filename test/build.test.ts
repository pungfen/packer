import { rm } from 'node:fs/promises'
import { afterAll, beforeAll, it } from 'vitest'

beforeAll(
  async () => {
    await rm('__fixtures', { force: true, recursive: true })
  }
)

afterAll(
  async () => {
    await rm('__fixtures', { force: true, recursive: true })
  }
)
