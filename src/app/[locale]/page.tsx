import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Calculator,
  Receipt,
  Wallet,
  Shield,
  TrendingDown,
  Building2,
  Percent,
  ArrowRight,
  FileText,
  BookOpen,
  Monitor,
  Scale,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });
  const baseUrl = getAppUrl();

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: t('meta_keywords'),
    openGraph: {
      title: t('meta_title'),
      description: t('meta_description'),
      type: 'website',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      url: baseUrl,
    },
    alternates: {
      canonical: baseUrl,
      languages: {
        vi: baseUrl,
        en: `${baseUrl}/en`,
      },
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });
  const baseUrl = getAppUrl();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AccountingHub.vn',
    url: baseUrl,
    description: t('meta_description'),
  };

  const tools = [
    { href: '/cong-cu/tinh-thue-tncn' as const, icon: Receipt, title: t('tool_tax_title'), desc: t('tool_tax_desc'), badge: 'Hot' },
    { href: '/cong-cu/tinh-luong-gross-net' as const, icon: Wallet, title: t('tool_salary_title'), desc: t('tool_salary_desc'), badge: null },
    { href: '/cong-cu/tinh-bhxh' as const, icon: Shield, title: t('tool_insurance_title'), desc: t('tool_insurance_desc'), badge: null },
    { href: '/cong-cu/tinh-khau-hao' as const, icon: TrendingDown, title: t('tool_depreciation_title'), desc: t('tool_depreciation_desc'), badge: null },
    { href: '/cong-cu/tinh-thue-ho-kinh-doanh' as const, icon: Building2, title: t('tool_business_tax_title'), desc: t('tool_business_tax_desc'), badge: 'Mới' },
    { href: '/cong-cu/tinh-vat' as const, icon: Percent, title: t('tool_vat_title'), desc: t('tool_vat_desc'), badge: null },
  ];

  const guides = [
    { href: '/huong-dan/freelancer' as const, title: t('guide_freelancer_title'), desc: t('guide_freelancer_desc') },
    { href: '/huong-dan/ho-kinh-doanh' as const, title: t('guide_hkd_title'), desc: t('guide_hkd_desc') },
    { href: '/huong-dan/doanh-nghiep-nho' as const, title: t('guide_sme_title'), desc: t('guide_sme_desc') },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 py-20 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-accent-400 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-accent-400" />
              {t('section_new_regulations_title')}
            </div>

            <h1 className="mb-4 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              {t('hero_title')}{' '}
              <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">
                {t('hero_highlight_1')}
              </span>
            </h1>

            <p className="mb-8 text-lg text-primary-100 sm:text-xl">
              {t('hero_description')}
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/cong-cu/tinh-thue-tncn"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
              >
                <Calculator className="h-5 w-5" />
                {t('hero_cta_tools')}
              </Link>
              <Link
                href="/huong-dan"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10"
              >
                <BookOpen className="h-5 w-5" />
                {t('hero_cta_guides')}
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: '6+', label: t('stats_tools') },
              { value: '20+', label: t('stats_templates') },
              { value: '30+', label: t('stats_guides') },
              { value: '10K+', label: t('stats_users') },
            ].map(stat => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-4 py-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-secondary-900">
              {t('section_tools_title')}
            </h2>
            <p className="text-secondary-500">{t('section_tools_description')}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(tool => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group relative rounded-xl border border-secondary-200 bg-white p-6 no-underline shadow-sm transition-all hover:border-primary-300 hover:shadow-md"
                >
                  {tool.badge && (
                    <span className="absolute right-4 top-4 rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {tool.badge}
                    </span>
                  )}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-secondary-900">{tool.title}</h3>
                  <p className="text-sm leading-relaxed text-secondary-500">{tool.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
                    Sử dụng ngay <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="bg-secondary-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-secondary-900">
              {t('section_guides_title')}
            </h2>
            <p className="text-secondary-500">{t('section_guides_description')}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {guides.map((guide, i) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group rounded-xl border border-secondary-200 bg-white p-6 no-underline transition-all hover:border-primary-300 hover:shadow-md"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-sm font-bold text-primary-600">
                  0{i + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-secondary-900">{guide.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-500">{guide.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary-600">
                  Đọc thêm <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Software Comparison Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-secondary-900">
              {t('section_software_title')}
            </h2>
            <p className="text-secondary-500">{t('section_software_description')}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { name: t('software_misa'), href: '/phan-mem/misa' as const, color: 'bg-blue-50 text-blue-600', popular: true },
              { name: t('software_fast'), href: '/phan-mem/fast' as const, color: 'bg-green-50 text-green-600', popular: false },
              { name: t('software_bravo'), href: '/phan-mem/bravo' as const, color: 'bg-orange-50 text-orange-600', popular: false },
            ].map(sw => (
              <Link
                key={sw.href}
                href={sw.href}
                className="group relative rounded-xl border border-secondary-200 bg-white p-6 text-center no-underline transition-all hover:border-primary-300 hover:shadow-md"
              >
                {sw.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
                    Phổ biến nhất
                  </span>
                )}
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${sw.color}`}>
                  <Monitor className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-secondary-900">{sw.name}</h3>
                <p className="text-sm text-primary-600 group-hover:underline">Xem review chi tiết →</p>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/phan-mem"
              className="inline-flex items-center gap-2 rounded-xl border border-primary-200 px-6 py-3 text-sm font-semibold text-primary-600 no-underline hover:bg-primary-50"
            >
              <Scale className="h-4 w-4" />
              {t('software_compare_title')}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">{t('cta_title')}</h2>
          <p className="mb-8 text-lg text-primary-100">{t('cta_description')}</p>
          <Link
            href="/cong-cu/tinh-thue-tncn"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
          >
            {t('cta_button')}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
