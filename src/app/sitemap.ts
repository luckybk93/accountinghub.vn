import type { MetadataRoute } from 'next';
import { getAppUrl } from '@/utils/AppConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getAppUrl();
  const now = new Date();

  const routes = [
    '/',
    '/cong-cu/tinh-thue-tncn',
    '/cong-cu/tinh-luong-gross-net',
    '/cong-cu/tinh-bhxh',
    '/cong-cu/tinh-khau-hao',
    '/cong-cu/tinh-thue-ho-kinh-doanh',
    '/cong-cu/tinh-vat',
    '/mau-bieu',
    '/huong-dan',
    '/huong-dan/freelancer',
    '/huong-dan/ho-kinh-doanh',
    '/huong-dan/doanh-nghiep-nho',
    '/phan-mem',
    '/phan-mem/misa',
    '/phan-mem/fast',
    '/phan-mem/bravo',
    '/khoa-hoc',
    '/ve-chung-toi',
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const priority = route === '/' ? 1.0 : route.startsWith('/cong-cu') ? 0.9 : 0.7;
    const changeFrequency = route.startsWith('/cong-cu') ? 'monthly' : 'weekly';

    // Vietnamese (default, no prefix)
    entries.push({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          vi: `${baseUrl}${route}`,
          en: `${baseUrl}/en${route}`,
        },
      },
    });
  }

  return entries;
}
