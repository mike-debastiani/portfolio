import Image from 'next/image'
import Container from '@/components/layout/Container'
import Grid from '@/components/layout/Grid'
import ScrollReveal from '@/components/atoms/ScrollReveal'
import { urlForImage } from '@/lib/sanity.client'
import { stegaClean } from '@sanity/client/stega'
import { getGridPlacementProps, type GridPlacement } from './gridPlacement'
import { getBlockPaddingClasses, type BlockPadding } from './padding'

export interface GalleryImage {
  image?: any
  alt?: string
  caption?: string
}

export interface ImageGalleryBlockProps {
  _key: string
  images?: GalleryImage[]
  layout?: string
  bentoLayout?: string
  padding?: BlockPadding
  gridPlacement?: GridPlacement | string
}

const bentoPatterns: Record<string, string[]> = {
  'bento-a': [
    'md:col-span-4 md:row-span-2',
    'md:col-span-2 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-3 md:row-span-1',
    'md:col-span-3 md:row-span-1',
  ],
  'bento-b': [
    'md:col-span-3 md:row-span-2',
    'md:col-span-3 md:row-span-2',
    'md:col-span-2 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-2 md:row-span-1',
  ],
  'bento-c': [
    'md:col-span-6 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-2 md:row-span-1',
    'md:col-span-3 md:row-span-1',
    'md:col-span-3 md:row-span-1',
  ],
}

// Bento D: three images in a row, then two wider ones; repeats every five images.
// Unlike A–C it uses aspect ratios instead of fixed row heights, so detailed
// images such as sketches stay large enough to read.
const bentoDPattern = [
  { item: 'md:col-span-2', frame: 'md:aspect-[16/9]', sizes: '(min-width: 768px) 33vw, 100vw' },
  { item: 'md:col-span-2', frame: 'md:aspect-[16/9]', sizes: '(min-width: 768px) 33vw, 100vw' },
  { item: 'md:col-span-2', frame: 'md:aspect-[16/9]', sizes: '(min-width: 768px) 33vw, 100vw' },
  { item: 'md:col-span-3', frame: 'md:aspect-[2/1]', sizes: '(min-width: 768px) 50vw, 100vw' },
  { item: 'md:col-span-3', frame: 'md:aspect-[2/1]', sizes: '(min-width: 768px) 50vw, 100vw' },
]

const defaultBentoClass = 'md:col-span-2 md:row-span-1'

function getBentoItem(layout: string, index: number) {
  if (layout === 'bento-d') {
    const { item, frame, sizes } = bentoDPattern[index % bentoDPattern.length]
    return { itemClass: item, frameClass: `aspect-video ${frame}`, sizes }
  }
  const pattern = bentoPatterns[layout]
  return {
    itemClass: pattern?.[index] ?? defaultBentoClass,
    frameClass: 'aspect-video md:aspect-auto md:h-full',
    sizes: '(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw',
  }
}

export default function ImageGalleryBlock({
  images,
  layout,
  bentoLayout,
  padding,
  gridPlacement,
}: ImageGalleryBlockProps) {
  if (!images || images.length === 0) {
    return null
  }

  const cleanLayout = stegaClean(layout) || 'grid'
  const cleanBentoLayout = stegaClean(bentoLayout) || 'bento-a'
  const placementProps = getGridPlacementProps(gridPlacement)
  const paddingClasses = getBlockPaddingClasses(padding)

  if (cleanLayout === 'carousel') {
    // Simple carousel implementation - you might want to use a library like Swiper for production
    return (
      <section className={paddingClasses}>
        <Container>
          <Grid>
            <div className={placementProps.className} style={placementProps.style}>
              <div className="w-full overflow-x-auto">
                <div className="flex gap-4">
                  {images.map((item, index) => {
                    const imageUrl = item.image
                      ? urlForImage(item.image, {
                          width: 2200,
                          quality: 92,
                          auto: 'format',
                        })
                      : null

                    if (!imageUrl) return null

                    return (
                      <ScrollReveal
                        as="figure"
                        key={index}
                        className="min-w-[80%] flex-shrink-0 md:min-w-[60%] xl:min-w-[40%]"
                        delay={index * 80}
                      >
                        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                          <Image
                            src={imageUrl}
                            alt={item.alt || item.caption || `Gallery image ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1200px) 40vw, (min-width: 768px) 60vw, 80vw"
                            quality={90}
                          />
                        </div>
                        {item.caption && (
                          <figcaption className="mt-2 text-sm text-primary-600">{item.caption}</figcaption>
                        )}
                      </ScrollReveal>
                    )
                  })}
                </div>
              </div>
            </div>
          </Grid>
        </Container>
      </section>
    )
  }

  if (cleanLayout === 'bento') {
    // Bento D matches the spacing of two consecutive full images (16px, 24px from xl).
    const rowClass =
      cleanBentoLayout === 'bento-d' ? 'xl:gap-6' : 'md:auto-rows-[140px] xl:auto-rows-[160px]'

    return (
      <section className={paddingClasses}>
        <Container>
          <Grid>
            <div className={placementProps.className} style={placementProps.style}>
              <div className={`grid grid-cols-1 gap-4 md:grid-cols-6 ${rowClass}`}>
                {images.map((item, index) => {
                  const imageUrl = item.image
                    ? urlForImage(item.image, {
                        width: 2200,
                        quality: 92,
                        auto: 'format',
                      })
                    : null

                  if (!imageUrl) return null

                  const { itemClass, frameClass, sizes } = getBentoItem(cleanBentoLayout, index)

                  return (
                    <ScrollReveal
                      as="figure"
                      key={index}
                      className={`w-full ${itemClass}`}
                      delay={index * 80}
                    >
                      <div className={`relative w-full overflow-hidden rounded-lg ${frameClass}`}>
                        <Image
                          src={imageUrl}
                          alt={item.alt || item.caption || `Gallery image ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes={sizes}
                          quality={90}
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="mt-2 text-sm text-primary-600">{item.caption}</figcaption>
                      )}
                    </ScrollReveal>
                  )
                })}
              </div>
            </div>
          </Grid>
        </Container>
      </section>
    )
  }

  if (cleanLayout === 'masonry') {
    // Simple masonry layout using CSS columns
    return (
      <section className={paddingClasses}>
        <Container>
          <Grid>
            <div className={placementProps.className} style={placementProps.style}>
              <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
                {images.map((item, index) => {
                  const imageUrl = item.image
                    ? urlForImage(item.image, {
                        width: 1800,
                        quality: 92,
                        auto: 'format',
                      })
                    : null

                  if (!imageUrl) return null

                  return (
                    <ScrollReveal
                      as="figure"
                      key={index}
                      className="mb-4 break-inside-avoid"
                      delay={index * 80}
                    >
                      <div className="relative w-full overflow-hidden rounded-lg">
                        <Image
                          src={imageUrl}
                          alt={item.alt || item.caption || `Gallery image ${index + 1}`}
                          width={800}
                          height={600}
                          className="h-auto w-full object-cover"
                          sizes="(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw"
                          quality={90}
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="mt-2 text-sm text-primary-600">{item.caption}</figcaption>
                      )}
                    </ScrollReveal>
                  )
                })}
              </div>
            </div>
          </Grid>
        </Container>
      </section>
    )
  }

  // Default: Grid layout
  return (
    <section className={paddingClasses}>
      <Container>
        <Grid>
          <div className={placementProps.className} style={placementProps.style}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {images.map((item, index) => {
                const imageUrl = item.image
                  ? urlForImage(item.image, {
                      width: 1800,
                      quality: 92,
                      auto: 'format',
                    })
                  : null

                if (!imageUrl) return null

                return (
                  <ScrollReveal
                    as="figure"
                    key={index}
                    className="w-full"
                    delay={index * 80}
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                      <Image
                        src={imageUrl}
                        alt={item.alt || item.caption || `Gallery image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw"
                        quality={90}
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="mt-2 text-sm text-primary-600">{item.caption}</figcaption>
                    )}
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  )
}
