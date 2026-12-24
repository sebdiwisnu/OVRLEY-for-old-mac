import { describe, expect, test } from 'vite-plus/test'
import { getFirstAvailableAcceleration } from '@/features/render-video/utils/codecUtils'
import { OUTPUT_FORMATS_BY_VALUE } from '@/features/render-video/data/renderConstants'

describe('VideoToolbox availability', () => {
  test('selects VideoToolbox on macOS when its encoder probe succeeds', () => {
    const availableCodecs = {
      h264Videotoolbox: true,
      videotoolbox: true,
      libx264: true,
    }

    expect(getFirstAvailableAcceleration(OUTPUT_FORMATS_BY_VALUE.h264, 'macos', availableCodecs).value).toBe('videotoolbox')
  })

  test('falls back to CPU when the VideoToolbox encoder probe fails', () => {
    const availableCodecs = {
      h264Videotoolbox: false,
      videotoolbox: false,
      libx264: true,
    }

    expect(getFirstAvailableAcceleration(OUTPUT_FORMATS_BY_VALUE.h264, 'macos', availableCodecs).value).toBe('cpu')
  })
})
