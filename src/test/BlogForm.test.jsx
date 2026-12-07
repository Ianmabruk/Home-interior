import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { BlogForm } from '../components/blog/BlogForm'

vi.mock('@services/api', () => ({
  api: {
    post: vi.fn(),
    patch: vi.fn(),
  },
}))

vi.mock('react-hot-toast', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

describe('BlogForm content gallery', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn((file) => `blob:${file.name}`),
      revokeObjectURL: vi.fn(),
    })
  })

  it('opens the gallery file input and previews multiple selected images', () => {
    const { container } = render(<BlogForm onSaved={vi.fn()} onCancel={vi.fn()} />)
    const input = container.querySelector('input[accept="image/*,video/*"][multiple]')
    expect(input).not.toBeNull()

    const clickSpy = vi.spyOn(input, 'click')
    fireEvent.click(screen.getByRole('button', { name: 'Add Gallery Images' }))
    expect(clickSpy).toHaveBeenCalledOnce()

    const files = [
      new File(['one'], 'one.jpg', { type: 'image/jpeg' }),
      new File(['two'], 'two.png', { type: 'image/png' }),
      new File(['three'], 'three.webp', { type: 'image/webp' }),
    ]
    fireEvent.change(input, { target: { files } })

    expect(screen.getAllByRole('img', { name: /Content image/i })).toHaveLength(3)
  })
})
