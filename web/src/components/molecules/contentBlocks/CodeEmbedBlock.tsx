'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { stegaClean } from '@sanity/client/stega'
import Container from '@/components/layout/Container'
import Grid from '@/components/layout/Grid'
import ScrollReveal from '@/components/atoms/ScrollReveal'
import { getGridPlacementProps, type GridPlacement } from './gridPlacement'
import { getBlockPaddingClasses, type BlockPadding } from './padding'

export interface CodeEmbedBlockProps {
  _key: string
  title?: string
  html?: string
  css?: string
  googleFontsUrl?: string
  backgroundColor?: string
  minHeight?: number
  padding?: BlockPadding
  gridPlacement?: GridPlacement | string
}

const GOOGLE_FONTS_PREFIX = 'https://fonts.googleapis.com/'

const clean = (value?: string) => (value ? stegaClean(value) : '')

// Prevents user CSS from closing the <style> tag early.
const escapeStyle = (css: string) => css.replace(/<\/style/gi, '<\\/style')

function buildDocument({ html, css, fontUrl }: { html: string; css: string; fontUrl: string }) {
  const fontLinks = fontUrl
    ? `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontUrl.replace(/"/g, '&quot;')}">`
    : ''

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base target="_blank">
${fontLinks}
<style>
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: transparent; }
body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; overflow: hidden; }
${escapeStyle(css)}
</style>
</head>
<body>
${html}
</body>
</html>`
}

export default function CodeEmbedBlock({
  title,
  html,
  css,
  googleFontsUrl,
  backgroundColor,
  minHeight,
  padding,
  gridPlacement,
}: CodeEmbedBlockProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState<number | undefined>(minHeight || undefined)

  const cleanHtml = clean(html)
  const cleanCss = clean(css)
  const cleanFontUrl = clean(googleFontsUrl)
  const fontUrl = cleanFontUrl.startsWith(GOOGLE_FONTS_PREFIX) ? cleanFontUrl : ''
  const cleanBackground = clean(backgroundColor)

  const srcDoc = useMemo(
    () => buildDocument({ html: cleanHtml, css: cleanCss, fontUrl }),
    [cleanHtml, cleanCss, fontUrl],
  )

  const measure = useCallback(() => {
    const doc = iframeRef.current?.contentDocument
    if (!doc?.documentElement) return
    const next = Math.ceil(doc.documentElement.scrollHeight)
    if (next > 0) setHeight(next)
  }, [])

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    let observer: ResizeObserver | undefined

    const handleLoad = () => {
      const doc = iframe.contentDocument
      if (!doc?.body) return
      measure()
      observer?.disconnect()
      observer = new ResizeObserver(measure)
      observer.observe(doc.body)
      // Re-measure once web fonts are in, since they change line heights.
      doc.fonts?.ready.then(measure).catch(() => {})
    }

    iframe.addEventListener('load', handleLoad)
    // srcDoc may already be loaded before the listener is attached.
    if (iframe.contentDocument?.readyState === 'complete') handleLoad()

    return () => {
      iframe.removeEventListener('load', handleLoad)
      observer?.disconnect()
    }
  }, [srcDoc, measure])

  if (!cleanHtml.trim()) return null

  const placementProps = getGridPlacementProps(gridPlacement)
  const paddingClasses = getBlockPaddingClasses(padding)

  return (
    <section className={paddingClasses}>
      <Container>
        <Grid>
          <ScrollReveal
            className={`${placementProps.className} w-full`}
            style={placementProps.style}
          >
            <div
              className="relative w-full overflow-hidden rounded-lg"
              style={cleanBackground ? { backgroundColor: cleanBackground } : undefined}
            >
              <iframe
                ref={iframeRef}
                title={clean(title) || 'Embedded content'}
                srcDoc={srcDoc}
                // No allow-scripts: embedded code can render HTML/CSS but never run JavaScript.
                // allow-same-origin lets this component measure the content height.
                sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
                className="block w-full border-0"
                style={{ height: height ? `${height}px` : undefined, minHeight: minHeight || undefined }}
              />
            </div>
          </ScrollReveal>
        </Grid>
      </Container>
    </section>
  )
}
