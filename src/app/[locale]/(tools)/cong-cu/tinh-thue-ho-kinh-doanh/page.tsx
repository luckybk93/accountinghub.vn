import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import { BusinessTaxCalculator } from '@/components/business-tax/BusinessTaxCalculator';

interface PageProps { params: Promise<{ locale: SupportedLocale }>; }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'BusinessTaxCalculator' });
  const baseUrl = getAppUrl();
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${locale === 'vi' ? '/cong-cu/tinh-thue-ho-kinh-doanh' : '/en/tools/business-tax'}`,
      languages: { vi: `${baseUrl}/cong-cu/tinh-thue-ho-kinh-doanh`, en: `${baseUrl}/en/tools/business-tax` },
    },
  };
}

export default async function BusinessTaxPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'BusinessTaxCalculator' });

  return (
    <>
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            Trang chủ / Công cụ / <span className="text-white">{t('breadcrumb_current')}</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{t('page_title')}</h1>
          <p className="mt-3 max-w-2xl text-primary-100">{t('page_description')}</p>
        </div>
      </section>
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <BusinessTaxCalculator />
        </div>
      </section>
    </>
  );
}
