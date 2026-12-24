import { describe, expect, test } from 'vite-plus/test'
import { getFirstAvailableAcceleration, getVisibleAccelerationOptions } from '@/features/render-video/utils/codecUtils'
import { OUTPUT_FORMATS_BY_VALUE } from '@/features/render-video/data/renderConstants'

describe('macOS composite acceleration', () => {
  test('uses CPU for MP4 even when VideoToolbox is available', () => {
    const availableCodecs = {
      h264Videotoolbox: true,
      videotoolbox: true,
      libx264: true,
    }

    expect(getVisibleAccelerationOptions(OUTPUT_FORMATS_BY_VALUE.h264, 'macos', availableCodecs).map(({ value }) => value)).toEqual(['cpu'])
    expect(getFirstAvailableAcceleration(OUTPUT_FORMATS_BY_VALUE.h264, 'macos', availableCodecs).value).toBe('cpu')
  })

  test('keeps VideoToolbox available for transparent ProRes exports', () => {
    const availableCodecs = {
      proresVideotoolbox: true,
      videotoolbox: true,
    }

    expect(getFirstAvailableAcceleration(OUTPUT_FORMATS_BY_VALUE.prores, 'macos', availableCodecs).value).toBe('videotoolbox')
  })
})
