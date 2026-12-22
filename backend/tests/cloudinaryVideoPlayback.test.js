import { describe, expect, it, jest } from '@jest/globals'

process.env.CLOUDINARY_VIDEO_CLOUD_NAME = 'test-video-cloud'
process.env.CLOUDINARY_VIDEO_API_KEY = 'test-video-key'
process.env.CLOUDINARY_VIDEO_API_SECRET = 'test-video-secret'

const { v2: cloudinary } = await import('cloudinary')
const { uploadVideo } = await import('../src/services/cloudinaryVideoService.js')

describe('Cloudinary video uploads', () => {
  it('uploads with the dedicated video account and returns authoritative metadata', async () => {
    const uploadResult = {
      secure_url: 'https://res.cloudinary.com/test-video-cloud/video/upload/v123/blogs/clip.mp4',
      public_id: 'blogs/clip',
      asset_id: 'video-asset-123',
      resource_type: 'video',
      version: 123,
      format: 'mp4',
      duration: 12,
      width: 1280,
      height: 720,
      bytes: 900000,
    }
    let uploadOptions
    const uploadSpy = jest.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((options, callback) => {
      uploadOptions = options
      return { end: () => callback(null, uploadResult) }
    })

    try {
      const uploaded = await uploadVideo(
        Buffer.from('video-data'),
        'video/mp4',
        'blogs',
        'clip.mp4',
        'stable-video-id',
      )

      expect(uploadOptions).toMatchObject({
        cloud_name: 'test-video-cloud',
        resource_type: 'video',
        public_id: 'stable-video-id',
      })
      expect(uploaded).toMatchObject({
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        assetId: uploadResult.asset_id,
        resourceType: 'video',
        version: 123,
      })
    } finally {
      uploadSpy.mockRestore()
    }
  })

  it('rejects a video response from a different cloud account', async () => {
    const uploadSpy = jest.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((options, callback) => ({
      end: () => callback(null, {
        secure_url: 'https://res.cloudinary.com/other-cloud/video/upload/v123/blogs/clip.mp4',
        public_id: 'blogs/clip',
        resource_type: 'video',
      }),
    }))
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {})

    try {
      await expect(
        uploadVideo(Buffer.from('video-data'), 'video/mp4', 'blogs', 'clip.mp4'),
      ).rejects.toMatchObject({ status: 502 })
    } finally {
      uploadSpy.mockRestore()
      errorSpy.mockRestore()
    }
  })
})
