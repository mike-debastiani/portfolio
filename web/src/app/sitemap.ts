import type { MetadataRoute } from 'next';
import { fetchSanity } from '@/lib/sanity.fetch';
import { SITE_URL } from '@/lib/seo';

// Rebuild the sitemap at most once per hour so new case studies show up without a redeploy.
export const revalidate = 3600;

const STATIC_ROUTES = ['', '/relevant-work', '/lab-projects', '/about', '/legal'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  let projectEntries: MetadataRoute.Sitemap = [];
  try {
    const projects = await fetchSanity<Array<{ slug: string; updatedAt?: string }>>(
      `*[_type == "project" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`
    );
    projectEntries = (projects ?? []).map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : undefined,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));
  } catch {
    // If Sanity is unreachable, still serve the static part of the sitemap.
  }

  return [...staticEntries, ...projectEntries];
}
