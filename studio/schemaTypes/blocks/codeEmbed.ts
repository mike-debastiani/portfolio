import { defineType, defineField } from 'sanity'
import { CodeIcon } from '@sanity/icons'
import { paddingField } from './padding'

const GOOGLE_FONTS_PREFIX = 'https://fonts.googleapis.com/'

export default defineType({
  name: 'codeEmbed',
  title: 'Code Embed',
  type: 'object',
  icon: CodeIcon,
  description:
    'Freier HTML/CSS-Container. Wird isoliert (iframe, ohne JavaScript) gerendert – eigene Styles und Schriften wirken nur innerhalb des Blocks.',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel (Barrierefreiheit)',
      type: 'string',
      description:
        'Kurze Beschreibung des Inhalts für Screenreader, z.B. «Key findings». Wird nicht angezeigt.',
      validation: (Rule) => Rule.required().error('Bitte einen Titel für Screenreader angeben'),
    }),
    defineField({
      name: 'html',
      title: 'HTML',
      type: 'text',
      rows: 16,
      description: 'Nur der Inhalt (kein <html>, <head> oder <body>). <script> wird nicht ausgeführt.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'css',
      title: 'CSS',
      type: 'text',
      rows: 12,
      description:
        'Styles gelten nur innerhalb dieses Blocks. Media Queries beziehen sich auf die Breite des Blocks, nicht des Bildschirms.',
    }),
    defineField({
      name: 'googleFontsUrl',
      title: 'Google Fonts URL',
      type: 'url',
      description:
        'Optional, z.B. https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500&display=swap – danach im CSS über font-family verwenden.',
      validation: (Rule) =>
        Rule.uri({ scheme: ['https'] }).custom((value) => {
          if (!value) return true
          return value.startsWith(GOOGLE_FONTS_PREFIX)
            ? true
            : `Nur URLs von ${GOOGLE_FONTS_PREFIX} sind erlaubt`
        }),
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Hintergrundfarbe',
      type: 'string',
      description: 'CSS-Farbe für den Container, z.B. #FDEEEE. Leer = transparent.',
    }),
    defineField({
      name: 'minHeight',
      title: 'Mindesthöhe (px)',
      type: 'number',
      description:
        'Optional. Reserviert Platz, bis die echte Höhe gemessen ist, und verhindert so Layout-Sprünge.',
      validation: (Rule) => Rule.min(0).max(4000),
    }),
    paddingField,
    defineField({
      name: 'gridPlacement',
      title: 'Layout im Grid',
      type: 'gridPlacement',
      description: 'Steuert die Platzierung im Layout-Grid pro Breakpoint.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title || 'Code Embed',
        subtitle: 'HTML/CSS-Container',
        media: CodeIcon,
      }
    },
  },
})
