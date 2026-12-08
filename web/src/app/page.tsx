import type { Metadata } from 'next';
import { Container } from '@/components/layout';
import HomeHeroSection from '@/components/organisms/HomeHeroSection';
import SelectedWorkSection from '@/components/organisms/SelectedWorkSection';
import WorkflowAtlasSection from '@/components/organisms/WorkflowAtlasSection';
import TestimonialSection from '@/components/organisms/TestimonialSection';
import FooterSection from '@/components/organisms/FooterSection';
import { getWorkflowAtlasData, getSelectedProjects, getHomeData, getAboutData } from '@/lib/sanity.queries';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, getPersonJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: '/' },
};

// Disable caching to ensure draft documents are always fetched
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const [workflowAtlasData, selectedProjects, homeData, aboutData] = await Promise.all([
    getWorkflowAtlasData(),
    getSelectedProjects(),
    getHomeData(),
    getAboutData(),
  ]);

  return (
    <main>
      {/* Structured data for search engines (not visible) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonJsonLd()) }}
      />
      <Container>
        <HomeHeroSection 
          homeData={homeData}
          subInfoItems={aboutData?.subInfoItems}
        />
      </Container>
      
      <SelectedWorkSection projects={selectedProjects} />
      
      <WorkflowAtlasSection data={workflowAtlasData} />
      
      {homeData?.showTestimonialSection !== false && (
        <TestimonialSection
          title={homeData?.testimonialSectionTitle}
          testimonials={homeData?.testimonials}
        />
      )}
      
      <FooterSection />
    </main>
  );
}
