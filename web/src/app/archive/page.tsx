import type { Metadata } from 'next';
import FooterSection from '@/components/organisms/FooterSection';
import ScrollReveal from '@/components/atoms/ScrollReveal';

export const metadata: Metadata = {
  title: 'Archive',
  description: 'Project archive of Mike De Bastiani.',
  // Placeholder page: keep it out of search results until it has real content.
  robots: { index: false, follow: true },
};

export default function Archive() {
  return (
    <main>
      <ScrollReveal>
        <h1>Archive</h1>
        <p>This is the archive page placeholder.</p>
      </ScrollReveal>
      <FooterSection />
    </main>
  );
}
