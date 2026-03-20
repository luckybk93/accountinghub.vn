import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  FileText,
  Download,
  Building2,
  Users,
  Receipt,
  Banknote,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Templates' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/mau-bieu' : `/${locale}/mau-bieu`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/mau-bieu`,
        en: `${baseUrl}/en/mau-bieu`,
      },
    },
  };
}

export default async function TemplatesPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Templates' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Mẫu biểu kế toán' },
    ],
  };

  const categories = [
    {
      icon: Building2,
      title: 'Hộ kinh doanh - Thông tư 152/2025/TT-BTC',
      description:
        'Bộ mẫu biểu đầy đủ theo Thông tư 152/2025/TT-BTC dành cho hộ kinh doanh, cá nhân kinh doanh. Bao gồm sổ chi tiết doanh thu, sổ chi phí, bảng kê hàng hóa mua vào - bán ra, tờ khai thuế GTGT, thuế TNCN.',
      templates: [
        'Sổ chi tiết doanh thu (Mẫu S1-HKD)',
        'Sổ chi tiết chi phí (Mẫu S2-HKD)',
        'Bảng kê mua hàng hóa, dịch vụ (Mẫu BK1-HKD)',
        'Bảng kê bán hàng hóa, dịch vụ (Mẫu BK2-HKD)',
        'Sổ theo dõi tài sản cố định (Mẫu S3-HKD)',
        'Sổ quỹ tiền mặt (Mẫu S4-HKD)',
      ],
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      badge: 'Mới 2025',
    },
    {
      icon: Receipt,
      title: 'Doanh nghiệp siêu nhỏ, nhỏ - Thông tư 99/2025/TT-BTC',
      description:
        'Hệ thống mẫu biểu kế toán theo Thông tư 99/2025/TT-BTC áp dụng cho doanh nghiệp siêu nhỏ và nhỏ. Đơn giản hóa so với Thông tư 133/2016, phù hợp với quy mô DN nhỏ.',
      templates: [
        'Bảng cân đối kế toán (Mẫu B01-DNSN)',
        'Báo cáo kết quả kinh doanh (Mẫu B02-DNSN)',
        'Sổ nhật ký chung (Mẫu S01-DNSN)',
        'Sổ cái tài khoản (Mẫu S02-DNSN)',
        'Chứng từ kế toán cơ bản',
        'Bảng tổng hợp chi tiết',
      ],
      color: 'bg-green-50 text-green-600 border-green-200',
      badge: 'Mới 2025',
    },
    {
      icon: Users,
      title: 'Hợp đồng lao động & Nhân sự',
      description:
        'Mẫu hợp đồng lao động theo Bộ luật Lao động 2019, phụ lục hợp đồng, quyết định tuyển dụng/chấm dứt, biên bản bàn giao. Cập nhật theo quy định mới nhất về bảo hiểm xã hội.',
      templates: [
        'Hợp đồng lao động xác định thời hạn',
        'Hợp đồng lao động không xác định thời hạn',
        'Phụ lục hợp đồng lao động',
        'Quyết định tuyển dụng',
        'Quyết định chấm dứt hợp đồng',
        'Biên bản bàn giao công việc',
      ],
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      badge: null,
    },
    {
      icon: Banknote,
      title: 'Bảng lương & Chấm công',
      description:
        'Mẫu bảng lương, bảng chấm công, phiếu lương chi tiết. Tự động tính BHXH, BHYT, BHTN, thuế TNCN theo biểu thuế lũy tiến. Phù hợp cho doanh nghiệp từ 1-50 nhân viên.',
      templates: [
        'Bảng chấm công hàng tháng',
        'Bảng thanh toán tiền lương',
        'Phiếu lương cá nhân',
        'Bảng tổng hợp BHXH, BHYT, BHTN',
        'Bảng tính thuế TNCN hàng tháng',
        'Bảng quyết toán thuế TNCN năm',
      ],
      color: 'bg-orange-50 text-orange-600 border-orange-200',
      badge: 'Hot',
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
            <span className="text-white">Mẫu biểu kế toán</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Cập nhật 2025</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Mẫu biểu kế toán miễn phí</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Tải miễn phí bộ mẫu biểu kế toán, hợp đồng lao động, bảng lương cập nhật theo Thông tư 152/2025 và Thông tư 99/2025. Định dạng Excel, sẵn sàng sử dụng.
          </p>
        </div>
      </section>

      {/* Template Categories */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className={`relative rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md ${cat.color.split(' ')[2] || 'border-secondary-200'}`}
                >
                  {cat.badge && (
                    <span className="absolute right-4 top-4 rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {cat.badge}
                    </span>
                  )}
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${cat.color.split(' ').slice(0, 2).join(' ')}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mb-3 text-xl font-bold text-secondary-900">{cat.title}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-secondary-600">{cat.description}</p>

                  <div className="space-y-2">
                    {cat.templates.map((tpl) => (
                      <div key={tpl} className="flex items-center gap-2 text-sm text-secondary-700">
                        <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                        {tpl}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                  >
                    <Download className="h-4 w-4" />
                    Tải bộ mẫu biểu
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-secondary-50 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-secondary-900">
            Hướng dẫn sử dụng mẫu biểu kế toán
          </h2>
          <div className="space-y-6 text-secondary-700 leading-relaxed">
            <div className="rounded-xl border border-secondary-200 bg-white p-6">
              <h3 className="mb-2 font-semibold text-secondary-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary-600" />
                Mẫu biểu theo Thông tư 152/2025/TT-BTC
              </h3>
              <p className="text-sm">
                Áp dụng từ ngày 01/01/2026, Thông tư 152 thay thế Thông tư 88/2021 và hướng dẫn chế độ kế toán cho hộ kinh doanh, cá nhân kinh doanh.
                Hộ kinh doanh phải mở ít nhất 4 loại sổ: Sổ chi tiết doanh thu, Sổ chi tiết chi phí, Bảng kê mua vào và Bảng kê bán ra.
                Hộ kinh doanh nộp thuế theo phương pháp kê khai phải lập sổ kế toán theo các mẫu tại Phụ lục II của Thông tư.
              </p>
            </div>

            <div className="rounded-xl border border-secondary-200 bg-white p-6">
              <h3 className="mb-2 font-semibold text-secondary-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary-600" />
                Mẫu biểu theo Thông tư 99/2025/TT-BTC
              </h3>
              <p className="text-sm">
                Thông tư 99 hướng dẫn chế độ kế toán cho doanh nghiệp siêu nhỏ, nhỏ. So với TT133/2016,
                hệ thống tài khoản được đơn giản hóa đáng kể, giảm từ hàng trăm tài khoản xuống còn 20-30 tài khoản chính.
                DN siêu nhỏ có thể chọn ghi sổ đơn thay vì ghi sổ kép.
              </p>
            </div>

            <div className="rounded-xl border border-secondary-200 bg-white p-6">
              <h3 className="mb-2 font-semibold text-secondary-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary-600" />
                Lưu ý khi sử dụng mẫu biểu
              </h3>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>Các mẫu biểu được cung cấp dưới dạng file Excel (.xlsx), có thể chỉnh sửa theo nhu cầu</li>
                <li>Kiểm tra kỹ thông tin trước khi nộp cho cơ quan thuế</li>
                <li>Nên kết hợp sử dụng với phần mềm kế toán để tự động hóa</li>
                <li>Cập nhật thường xuyên theo các thông tư, nghị định mới</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Cần hỗ trợ thêm về kế toán?
          </h2>
          <p className="mb-6 text-primary-100">
            Khám phá các công cụ tính thuế miễn phí và hướng dẫn kế toán chi tiết
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/cong-cu/tinh-thue-tncn"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
            >
              Công cụ tính thuế
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/huong-dan"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10"
            >
              Hướng dẫn kế toán
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
