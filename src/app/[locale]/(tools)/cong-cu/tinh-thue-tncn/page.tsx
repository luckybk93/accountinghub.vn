import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import { TaxCalculator } from '@/components/tax-calculator/TaxCalculator';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'TaxCalculator' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/cong-cu/tinh-thue-tncn' : '/en/tools/income-tax';

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: t('meta_keywords'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: { vi: `${baseUrl}/cong-cu/tinh-thue-tncn`, en: `${baseUrl}/en/tools/income-tax` },
    },
  };
}

export default async function TaxCalculatorPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'TaxCalculator' });
  const baseUrl = getAppUrl();

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t('page_title'),
    description: t('meta_description'),
    url: `${baseUrl}/cong-cu/tinh-thue-tncn`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [1, 2, 3, 4, 5].map(i => ({
      '@type': 'Question',
      name: t(`faq_q${i}`),
      acceptedAnswer: { '@type': 'Answer', text: t(`faq_a${i}`) },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('breadcrumb_home'), item: baseUrl },
      { '@type': 'ListItem', position: 2, name: t('breadcrumb_tools'), item: `${baseUrl}/#tools` },
      { '@type': 'ListItem', position: 3, name: t('breadcrumb_current') },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <span>{t('breadcrumb_home')}</span> / <span>{t('breadcrumb_tools')}</span> / <span className="text-white">{t('breadcrumb_current')}</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{t('page_title')}</h1>
          <p className="mt-3 max-w-2xl text-primary-100">{t('page_description')}</p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <TaxCalculator />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary-50 py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900">{t('faq_title')}</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <details key={i} className="group rounded-xl border border-secondary-200 bg-white">
                <summary className="cursor-pointer px-6 py-4 font-medium text-secondary-900 hover:text-primary-600">
                  {t(`faq_q${i}`)}
                </summary>
                <div className="border-t border-secondary-100 px-6 py-4 text-sm leading-relaxed text-secondary-600">
                  {t(`faq_a${i}`)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
