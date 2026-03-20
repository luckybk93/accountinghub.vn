import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import { InsuranceCalculator } from '@/components/insurance-calculator/InsuranceCalculator';

interface PageProps { params: Promise<{ locale: SupportedLocale }>; }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'InsuranceCalculator' });
  const baseUrl = getAppUrl();
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${locale === 'vi' ? '/cong-cu/tinh-bhxh' : '/en/tools/social-insurance'}`,
      languages: { vi: `${baseUrl}/cong-cu/tinh-bhxh`, en: `${baseUrl}/en/tools/social-insurance` },
    },
  };
}

export default async function InsuranceCalculatorPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'InsuranceCalculator' });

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
          <InsuranceCalculator />
        </div>
      </section>
    </>
  );
}
