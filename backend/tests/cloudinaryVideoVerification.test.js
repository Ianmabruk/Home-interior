import { describe, expect, it, jest } from '@jest/globals'

process.env.CLOUDINARY_VIDEO_CLOUD_NAME = 'test-video-cloud'
process.env.CLOUDINARY_VIDEO_API_KEY = 'test-video-key'
process.env.CLOUDINARY_VIDEO_API_SECRET = 'test-video-secret'

const { v2: cloudinary } = await import('cloudinary')
const { generateVideoUploadSignature } = await import('../src/services/cloudinaryVideoService.js')

describe('Cloudinary video upload signatures', () => {
  it('signs the video public ID and folder with the video account secret', () => {
    const signRequest = jest.spyOn(cloudinary.utils, 'api_sign_request').mockReturnValue('test-signature')

    try {
      const signed = generateVideoUploadSignature({ publicId: 'blog-video-123' })

      expect(signRequest).toHaveBeenCalledWith(
        expect.objectContaining({
          folder: 'blogs',
          public_id: 'blog-video-123',
          timestamp: expect.any(Number),
        }),
        'test-video-secret',
      )
      expect(signed).toMatchObject({
        cloudName: 'test-video-cloud',
        apiKey: 'test-video-key',
        signature: 'test-signature',
        folder: 'blogs',
        publicId: 'blog-video-123',
        resourceType: 'video',
      })
    } finally {
      signRequest.mockRestore()
    }
  })

  it('rejects invalid public IDs before generating a signature', () => {
    expect(() => generateVideoUploadSignature({ publicId: '../private' })).toThrow(
      'A valid Cloudinary public ID is required.',
    )
  })
})
