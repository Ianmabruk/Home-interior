import { validateEnv } from '../src/config/env.js'

describe('environment validation', () => {
  it('allows production startup without video provider credentials', () => {
    const previousNodeEnv = process.env.NODE_ENV
    const videoVariables = [
      'CLOUDINARY_VIDEO_CLOUD_NAME',
      'CLOUDINARY_VIDEO_API_KEY',
      'CLOUDINARY_VIDEO_API_SECRET',
      'HYPERSERVE_API_KEY',
      'HYPERSERVE_API_BASE_URL',
    ]
    const previousValues = Object.fromEntries(videoVariables.map((name) => [name, process.env[name]]))

    process.env.NODE_ENV = 'production'
    videoVariables.forEach((name) => delete process.env[name])

    try {
      expect(() => validateEnv()).not.toThrow()
    } finally {
      if (previousNodeEnv === undefined) delete process.env.NODE_ENV
      else process.env.NODE_ENV = previousNodeEnv
      videoVariables.forEach((name) => {
        if (previousValues[name] === undefined) delete process.env[name]
        else process.env[name] = previousValues[name]
      })
    }
  })
})
