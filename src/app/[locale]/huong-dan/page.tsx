import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  BookOpen,
  User,
  Building2,
  Briefcase,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Guides' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/huong-dan' : `/${locale}/huong-dan`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/huong-dan`,
        en: `${baseUrl}/en/huong-dan`,
      },
    },
  };
}

export default async function GuidesPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Guides' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Hướng dẫn kế toán' },
    ],
  };

  const guides = [
    {
      href: '/huong-dan/freelancer' as const,
      icon: User,
      title: 'Hướng dẫn thuế cho Freelancer',
      description:
        'Freelancer có thu nhập trên 100 triệu/năm cần biết gì về thuế? Hướng dẫn từ A-Z: đăng ký MST, kê khai thuế TNCN, thuế GTGT, chọn hình thức kinh doanh phù hợp.',
      topics: [
        'Khi nào phải nộp thuế',
        'Thuế suất 10% khoán / biểu lũy tiến',
        'Ngưỡng doanh thu chịu thuế GTGT',
        'Chọn mô hình: cá nhân, hộ KD, công ty',
      ],
      color: 'bg-purple-50 text-purple-600',
      borderColor: 'hover:border-purple-300',
    },
    {
      href: '/huong-dan/ho-kinh-doanh' as const,
      icon: Building2,
      title: 'Kế toán Hộ kinh doanh theo TT152/2025',
      description:
        'Thông tư 152/2025/TT-BTC có hiệu lực từ 01/01/2026. Tìm hiểu yêu cầu mới về sổ sách kế toán, nghĩa vụ thuế và cách chuyển đổi từ TT88/2021.',
      topics: [
        'Tổng quan Thông tư 152/2025',
        'Các sổ kế toán bắt buộc',
        'Nghĩa vụ thuế GTGT, TNCN',
        'Chuyển đổi từ TT88/2021',
      ],
      color: 'bg-blue-50 text-blue-600',
      borderColor: 'hover:border-blue-300',
    },
    {
      href: '/huong-dan/doanh-nghiep-nho' as const,
      icon: Briefcase,
      title: 'Kế toán DN siêu nhỏ, nhỏ theo TT99/2025',
      description:
        'Thông tư 99/2025/TT-BTC đơn giản hóa chế độ kế toán cho DN siêu nhỏ và nhỏ. Tìm hiểu hệ thống tài khoản mới, báo cáo tài chính đơn giản và các lựa chọn ghi sổ.',
      topics: [
        'Tổng quan Thông tư 99/2025',
        'Hệ thống tài khoản đơn giản',
        'DN siêu nhỏ: ghi sổ đơn vs kép',
        'Báo cáo tài chính đơn giản',
      ],
      color: 'bg-green-50 text-green-600',
      borderColor: 'hover:border-green-300',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <span className="text-white">Hướng dẫn kế toán</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Cập nhật theo quy định 2025-2026</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Hướng dẫn kế toán & thuế</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Hướng dẫn chi tiết, dễ hiểu về kế toán và thuế dành cho freelancer, hộ kinh doanh và doanh nghiệp nhỏ. Cập nhật theo Thông tư 152/2025 và Thông tư 99/2025.
          </p>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {guides.map((guide, i) => {
              const Icon = guide.icon;
              return (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className={`group rounded-xl border border-secondary-200 bg-white p-6 no-underline transition-all hover:shadow-md ${guide.borderColor}`}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${guide.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-bold text-secondary-400">0{i + 1}</span>
                  </div>
                  <h2 className="mb-3 text-xl font-bold text-secondary-900">{guide.title}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-secondary-600">{guide.description}</p>

                  <div className="space-y-2 mb-6">
                    {guide.topics.map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-sm text-secondary-700">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-primary-500" />
                        {topic}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-sm font-medium text-primary-600">
                    Đọc hướng dẫn
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary-50 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-secondary-900">
            Cần tính thuế nhanh?
          </h2>
          <p className="mb-6 text-secondary-600">
            Sử dụng bộ công cụ miễn phí để tính thuế TNCN, lương Gross-Net, BHXH và nhiều hơn nữa
          </p>
          <Link
            href="/cong-cu/tinh-thue-tncn"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white no-underline shadow-lg transition-transform hover:scale-105"
          >
            Sử dụng công cụ tính thuế
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
