import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Monitor,
  CheckCircle,
  XCircle,
  Star,
  ArrowRight,
  ExternalLink,
  Factory,
  Building2,
  Settings,
  BarChart3,
  Shield,
  Layers,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/phan-mem/bravo' : `/${locale}/phan-mem/bravo`;

  return {
    title: 'Review Bravo 2025 - Ưu nhược điểm, Giá, Ai nên dùng | AccountingHub.vn',
    description: 'Đánh giá chi tiết phần mềm kế toán Bravo: 3600+ doanh nghiệp, tích hợp ERP, phù hợp DN sản xuất và xây dựng.',
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/phan-mem/bravo`,
        en: `${baseUrl}/en/phan-mem/bravo`,
      },
    },
  };
}

export default async function BravoReviewPage({ params }: PageProps) {
  const { locale } = await params;
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Phần mềm', item: `${baseUrl}/phan-mem` },
      { '@type': 'ListItem', position: 3, name: 'Bravo' },
    ],
  };

  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Bravo',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Windows, iOS, Android',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.0', reviewCount: '280', bestRating: '5' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <Link href="/phan-mem" className="hover:text-white no-underline text-primary-200">Phần mềm</Link>
            {' / '}
            <span className="text-white">Bravo</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-orange-500/20">
              <Monitor className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold sm:text-4xl">Review Bravo 2025</h1>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-white/30'}`} />
                  ))}
                  <span className="ml-1 text-sm">4.0/5</span>
                </div>
                <span className="text-primary-200">|</span>
                <span className="text-sm text-primary-200">3,600+ doanh nghiệp</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">

          {/* Overview */}
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Tổng quan</h2>
            <p className="text-secondary-700 leading-relaxed mb-4">
              Bravo là phần mềm quản trị doanh nghiệp (ERP) của Công ty Phần mềm Bravo, phục vụ hơn 3,600 doanh nghiệp tại Việt Nam. Khác với MISA và Fast chủ yếu tập trung vào kế toán, Bravo tiếp cận theo hướng ERP tích hợp toàn diện.
            </p>
            <p className="text-secondary-700 leading-relaxed">
              Bravo đặc biệt mạnh trong lĩnh vực <strong>sản xuất, xây dựng và phân phối</strong>. Các dòng sản phẩm chính: <strong>Bravo 7</strong> (phiên bản mới nhất), <strong>Bravo 8</strong> (nền tảng cloud), với khả năng quản lý đa chi nhánh, đa kho, đa tiền tệ.
            </p>
          </div>

          {/* Key Features */}
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Tính năng nổi bật</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Layers, title: 'ERP tích hợp', desc: 'Kế toán, bán hàng, mua hàng, kho, sản xuất, nhân sự trong một hệ thống thống nhất' },
                { icon: Factory, title: 'Quản lý sản xuất', desc: 'Module sản xuất chuyên sâu: BOM, lệnh sản xuất, tính giá thành sản phẩm, quản lý công đoạn' },
                { icon: Building2, title: 'Đa chi nhánh', desc: 'Quản lý nhiều chi nhánh, nhà máy, kho hàng. Báo cáo hợp nhất và riêng lẻ theo từng đơn vị' },
                { icon: BarChart3, title: 'Business Intelligence', desc: 'Dashboard trực quan, phân tích dữ liệu, cảnh báo KPI, dự báo tài chính' },
                { icon: Settings, title: 'Tùy biến quy trình', desc: 'Thiết kế workflow phê duyệt, quy trình mua hàng, bán hàng theo quy mô DN' },
                { icon: Shield, title: 'Bảo mật enterprise', desc: 'Phân quyền chi tiết, audit trail, mã hóa dữ liệu, backup tự động' },
              ].map(feat => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="flex gap-3 items-start">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                      <Icon className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary-900 text-sm">{feat.title}</h3>
                      <p className="text-xs text-secondary-600 mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing */}
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Bảng giá</h2>
            <p className="text-secondary-700 mb-4">
              Bravo định giá theo số module và quy mô triển khai. Do tính chất ERP, chi phí thường cao hơn phần mềm kế toán thuần túy:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-secondary-200 bg-secondary-50">
                    <th className="px-4 py-3 text-left font-semibold text-secondary-700">Gói</th>
                    <th className="px-4 py-3 text-left font-semibold text-secondary-700">Ước tính giá</th>
                    <th className="px-4 py-3 text-left font-semibold text-secondary-700">Bao gồm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-100">
                  <tr>
                    <td className="px-4 py-3 font-medium text-secondary-900">Kế toán cơ bản</td>
                    <td className="px-4 py-3 text-secondary-600">~10-20 triệu/năm</td>
                    <td className="px-4 py-3 text-secondary-600">Kế toán, mua hàng, bán hàng, kho</td>
                  </tr>
                  <tr className="bg-secondary-50">
                    <td className="px-4 py-3 font-medium text-secondary-900">ERP Standard</td>
                    <td className="px-4 py-3 text-secondary-600">~30-60 triệu/năm</td>
                    <td className="px-4 py-3 text-secondary-600">+ Sản xuất, nhân sự, lương, TSCĐ</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-secondary-900">ERP Enterprise</td>
                    <td className="px-4 py-3 text-secondary-600">~80-200+ triệu/năm</td>
                    <td className="px-4 py-3 text-secondary-600">+ Đa chi nhánh, BI, API, tùy biến</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-secondary-500">* Giá ước tính bao gồm triển khai và đào tạo. Liên hệ Bravo để nhận báo giá chính xác.</p>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-8">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h2 className="mb-4 text-xl font-bold text-green-800">Ưu điểm</h2>
              <div className="space-y-3">
                {[
                  'Giải pháp ERP tích hợp toàn diện',
                  'Module sản xuất chuyên sâu nhất trong 3 PM',
                  'Quản lý đa chi nhánh, đa kho mạnh',
                  'Tính giá thành sản phẩm chính xác',
                  'Dashboard BI trực quan',
                  'Có phiên bản cloud và mobile app',
                  'Phù hợp DN có quy trình phức tạp',
                ].map(pro => (
                  <div key={pro} className="flex gap-2 items-start text-sm text-green-700">
                    <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    {pro}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
              <h2 className="mb-4 text-xl font-bold text-red-800">Nhược điểm</h2>
              <div className="space-y-3">
                {[
                  'Chi phí cao nhất trong 3 phần mềm',
                  'Triển khai phức tạp, cần thời gian 1-3 tháng',
                  'Cần đào tạo kỹ lưỡng cho nhân viên',
                  'Quá mạnh cho DN nhỏ, siêu nhỏ',
                  'Không có bản miễn phí hoặc dùng thử trực tuyến',
                  'Số lượng khách hàng ít hơn MISA',
                ].map(con => (
                  <div key={con} className="flex gap-2 items-start text-sm text-red-700">
                    <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    {con}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Who should use */}
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Ai nên dùng Bravo?</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-green-50 p-4">
                <h3 className="font-semibold text-green-800 mb-2">Phù hợp</h3>
                <ul className="text-sm text-green-700 space-y-1.5">
                  <li>DN sản xuất (thực phẩm, may mặc, cơ khí...)</li>
                  <li>DN xây dựng, nhà thầu</li>
                  <li>DN phân phối, bán buôn nhiều kho</li>
                  <li>DN vừa (50-300 nhân viên)</li>
                  <li>DN cần ERP tích hợp, không muốn dùng nhiều PM</li>
                </ul>
              </div>
              <div className="rounded-lg bg-orange-50 p-4">
                <h3 className="font-semibold text-orange-800 mb-2">Cân nhắc thêm</h3>
                <ul className="text-sm text-orange-700 space-y-1.5">
                  <li>DN siêu nhỏ, Hộ KD (quá phức tạp, dùng MISA)</li>
                  <li>DN dịch vụ đơn giản (dùng MISA hoặc Fast)</li>
                  <li>Startup ngân sách hạn chế</li>
                  <li>DN chỉ cần kế toán thuần túy</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl bg-gradient-to-r from-orange-600 to-orange-800 p-8 text-center text-white">
            <h2 className="mb-3 text-2xl font-bold">Liên hệ Bravo để nhận tư vấn</h2>
            <p className="mb-6 text-orange-100">
              Đặt lịch tư vấn miễn phí. Đội ngũ Bravo sẽ phân tích nhu cầu và đề xuất giải pháp phù hợp cho doanh nghiệp bạn.
            </p>
            <a
              href="https://bravo.com.vn"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-bold text-orange-700 no-underline shadow-lg transition-transform hover:scale-105"
            >
              Đăng ký tư vấn miễn phí
              <ExternalLink className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs text-orange-200">
              * Link affiliate - AccountingHub.vn có thể nhận hoa hồng khi bạn đăng ký qua link này
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <Link href="/phan-mem/fast" className="text-sm font-medium text-primary-600 no-underline hover:underline flex items-center gap-1">
              <ArrowRight className="h-4 w-4 rotate-180" />
              Trước: Review Fast
            </Link>
            <Link href="/phan-mem" className="text-sm font-medium text-primary-600 no-underline hover:underline flex items-center gap-1">
              Quay lại so sánh tổng hợp
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
