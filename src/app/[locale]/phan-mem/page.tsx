import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Monitor,
  CheckCircle,
  XCircle,
  ArrowRight,
  Star,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Software' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/phan-mem' : `/${locale}/phan-mem`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/phan-mem`,
        en: `${baseUrl}/en/phan-mem`,
      },
    },
  };
}

export default async function SoftwarePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Software' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'So sánh phần mềm kế toán' },
    ],
  };

  const software = [
    {
      name: 'MISA SME / AMIS',
      href: '/phan-mem/misa' as const,
      logo: 'bg-blue-50 text-blue-600',
      rating: 4.5,
      customers: '250,000+',
      pricing: 'Từ 2.95 triệu/năm',
      bestFor: 'DN nhỏ, Hộ KD, Freelancer',
      popular: true,
      features: {
        cloudBased: true,
        mobileApp: true,
        invoiceIntegration: true,
        bankConnect: true,
        multiUser: true,
        inventory: true,
        payroll: true,
        fixedAssets: true,
        freeVersion: true,
        api: true,
      },
      pros: ['Giao diện thân thiện', 'Hệ sinh thái đầy đủ', 'Hỗ trợ tốt', 'Có bản miễn phí'],
      cons: ['Giá cao cho bản đầy đủ', 'Có thể chậm với dữ liệu lớn'],
    },
    {
      name: 'Fast Accounting',
      href: '/phan-mem/fast' as const,
      logo: 'bg-green-50 text-green-600',
      rating: 4.2,
      customers: '8,000+',
      pricing: 'Liên hệ báo giá',
      bestFor: 'DN nhỏ & vừa, Báo cáo chi tiết',
      popular: false,
      features: {
        cloudBased: true,
        mobileApp: false,
        invoiceIntegration: true,
        bankConnect: true,
        multiUser: true,
        inventory: true,
        payroll: true,
        fixedAssets: true,
        freeVersion: false,
        api: true,
      },
      pros: ['Hệ thống báo cáo mạnh', 'Ổn định', 'Tùy biến cao', 'Hỗ trợ đa ngành'],
      cons: ['Giao diện cũ', 'Không có bản miễn phí', 'Học sử dụng lâu hơn'],
    },
    {
      name: 'Bravo',
      href: '/phan-mem/bravo' as const,
      logo: 'bg-orange-50 text-orange-600',
      rating: 4.0,
      customers: '3,600+',
      pricing: 'Liên hệ báo giá',
      bestFor: 'DN vừa, Sản xuất, Xây dựng',
      popular: false,
      features: {
        cloudBased: true,
        mobileApp: true,
        invoiceIntegration: true,
        bankConnect: true,
        multiUser: true,
        inventory: true,
        payroll: true,
        fixedAssets: true,
        freeVersion: false,
        api: true,
      },
      pros: ['Tích hợp ERP', 'Phù hợp sản xuất', 'Quản lý kho mạnh', 'Đa chi nhánh'],
      cons: ['Chi phí cao hơn', 'Triển khai phức tạp', 'Cần đào tạo kỹ'],
    },
  ];

  const featureLabels: Record<string, string> = {
    cloudBased: 'Cloud / SaaS',
    mobileApp: 'Ứng dụng di động',
    invoiceIntegration: 'Hóa đơn điện tử',
    bankConnect: 'Kết nối ngân hàng',
    multiUser: 'Nhiều người dùng',
    inventory: 'Quản lý kho',
    payroll: 'Tính lương',
    fixedAssets: 'Quản lý TSCĐ',
    freeVersion: 'Bản miễn phí',
    api: 'API tích hợp',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <span className="text-white">So sánh phần mềm kế toán</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Cập nhật 2025</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">So sánh phần mềm kế toán hàng đầu Việt Nam</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            So sánh chi tiết MISA, Fast Accounting và Bravo - 3 phần mềm kế toán phổ biến nhất. Giúp bạn chọn giải pháp phù hợp nhất cho doanh nghiệp.
          </p>
        </div>
      </section>

      {/* Quick Comparison Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900 text-center">Tổng quan nhanh</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {software.map(sw => (
              <div key={sw.name} className={`relative rounded-xl border bg-white p-6 shadow-sm ${sw.popular ? 'border-primary-300 ring-2 ring-primary-100' : 'border-secondary-200'}`}>
                {sw.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
                    Phổ biến nhất
                  </span>
                )}
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${sw.logo}`}>
                  <Monitor className="h-7 w-7" />
                </div>
                <h3 className="mb-1 text-center text-xl font-bold text-secondary-900">{sw.name}</h3>
                <div className="mb-3 flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(sw.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-secondary-200'}`} />
                  ))}
                  <span className="ml-1 text-sm text-secondary-500">{sw.rating}</span>
                </div>
                <div className="mb-4 space-y-2 text-center text-sm text-secondary-600">
                  <p><strong>{sw.customers}</strong> khách hàng</p>
                  <p className="font-semibold text-primary-600">{sw.pricing}</p>
                  <p className="text-xs">Phù hợp: {sw.bestFor}</p>
                </div>
                <div className="mb-4 space-y-1.5">
                  {sw.pros.slice(0, 3).map(pro => (
                    <div key={pro} className="flex items-center gap-2 text-xs text-green-700">
                      <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                      {pro}
                    </div>
                  ))}
                </div>
                <Link
                  href={sw.href}
                  className="block w-full rounded-lg bg-primary-600 py-2.5 text-center text-sm font-semibold text-white no-underline hover:bg-primary-700 transition-colors"
                >
                  Xem review chi tiết
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="bg-secondary-50 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900 text-center">So sánh tính năng chi tiết</h2>
          <div className="overflow-x-auto rounded-xl border border-secondary-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50">
                  <th className="px-6 py-4 text-left font-semibold text-secondary-700">Tính năng</th>
                  {software.map(sw => (
                    <th key={sw.name} className="px-6 py-4 text-center font-semibold text-secondary-700">
                      {sw.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary-100">
                {Object.entries(featureLabels).map(([key, label]) => (
                  <tr key={key} className="hover:bg-secondary-50">
                    <td className="px-6 py-3 text-secondary-700">{label}</td>
                    {software.map(sw => (
                      <td key={`${sw.name}-${key}`} className="px-6 py-3 text-center">
                        {sw.features[key as keyof typeof sw.features] ? (
                          <CheckCircle className="mx-auto h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="mx-auto h-5 w-5 text-secondary-300" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-secondary-50 font-medium">
                  <td className="px-6 py-3 text-secondary-700">Giá</td>
                  {software.map(sw => (
                    <td key={`${sw.name}-price`} className="px-6 py-3 text-center text-primary-600">
                      {sw.pricing}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900 text-center">Ưu & nhược điểm</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {software.map(sw => (
              <div key={sw.name} className="rounded-xl border border-secondary-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-secondary-900">{sw.name}</h3>
                <div className="mb-4">
                  <h4 className="mb-2 text-sm font-semibold text-green-700">Ưu điểm</h4>
                  <div className="space-y-1.5">
                    {sw.pros.map(pro => (
                      <div key={pro} className="flex items-center gap-2 text-sm text-secondary-700">
                        <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                        {pro}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-red-700">Nhược điểm</h4>
                  <div className="space-y-1.5">
                    {sw.cons.map(con => (
                      <div key={con} className="flex items-center gap-2 text-sm text-secondary-700">
                        <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                        {con}
                      </div>
                    ))}
                  </div>
                </div>
                <Link
                  href={sw.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 no-underline hover:underline"
                >
                  Đọc review đầy đủ <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendation */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Chưa biết chọn phần mềm nào?</h2>
          <p className="mb-6 text-primary-100">
            Hộ KD & DN siêu nhỏ: Bắt đầu với MISA AMIS (có bản miễn phí). DN nhỏ cần báo cáo chi tiết: Fast Accounting. DN sản xuất: Bravo.
          </p>
          <Link
            href="/phan-mem/misa"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
          >
            Bắt đầu với MISA (miễn phí)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
