'use client'

import { useEffect, useState } from 'react'

export interface DeferredVideoProps {
  src: string
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  width?: number
  height?: number
}

const FALLBACK_RATIO = '16 / 9'

/**
 * Calls `callback` once every stylesheet in the document has loaded.
 */
function whenStylesheetsLoaded(callback: () => void) {
  const pending = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
  ).filter((link) => !link.sheet)

  if (pending.length === 0) {
    callback()
    return () => {}
  }

  let remaining = pending.length
  const handleDone = () => {
    remaining -= 1
    if (remaining === 0) callback()
  }

  pending.forEach((link) => {
    link.addEventListener('load', handleDone, { once: true })
    link.addEventListener('error', handleDone, { once: true })
  })

  return () => {
    pending.forEach((link) => {
      link.removeEventListener('load', handleDone)
      link.removeEventListener('error', handleDone)
    })
  }
}

/**
 * Renders a native <video> only after the page CSS has loaded.
 *
 * Firefox builds the controls of <video controls> with a script that measures the
 * element as soon as it is parsed. If that happens before the stylesheet arrives
 * (first visit or hard reload), Firefox paints the page unstyled for a moment.
 * Until then, an empty box with the video's aspect ratio keeps the layout stable.
 */
export default function DeferredVideo({
  src,
  autoPlay = false,
  loop = false,
  muted = false,
  width,
  height,
}: DeferredVideoProps) {
  const [ready, setReady] = useState(false)
  const hasSize = Boolean(width && height && width > 0 && height > 0)
  const aspectRatio = hasSize ? `${width} / ${height}` : FALLBACK_RATIO

  useEffect(() => whenStylesheetsLoaded(() => setReady(true)), [])

  if (!ready) {
    return <div aria-hidden="true" className="w-full rounded-lg" style={{ aspectRatio }} />
  }

  return (
    <video
      src={src}
      controls
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline
      preload="metadata"
      width={hasSize ? width : undefined}
      height={hasSize ? height : undefined}
      className="block h-auto w-full rounded-lg"
    />
  )
}
