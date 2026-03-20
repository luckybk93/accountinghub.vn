import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Building2,
  BookOpen,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  Calculator,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HouseholdBusinessGuide' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/huong-dan/ho-kinh-doanh' : `/${locale}/huong-dan/ho-kinh-doanh`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/huong-dan/ho-kinh-doanh`,
        en: `${baseUrl}/en/huong-dan/ho-kinh-doanh`,
      },
    },
  };
}

export default async function HouseholdBusinessGuidePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HouseholdBusinessGuide' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Hướng dẫn', item: `${baseUrl}/huong-dan` },
      { '@type': 'ListItem', position: 3, name: 'Kế toán Hộ kinh doanh' },
    ],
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
            <Link href="/huong-dan" className="hover:text-white no-underline text-primary-200">Hướng dẫn</Link>
            {' / '}
            <span className="text-white">Kế toán Hộ kinh doanh</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Thông tư 152/2025/TT-BTC</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Kế toán Hộ kinh doanh theo Thông tư 152/2025</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Hướng dẫn chi tiết chế độ kế toán cho hộ kinh doanh, cá nhân kinh doanh theo Thông tư 152/2025/TT-BTC. Có hiệu lực từ 01/01/2026.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="border-b border-secondary-200 bg-white py-6">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary-500">Mục lục</h2>
          <nav className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { id: 'tong-quan', label: '1. Tổng quan Thông tư 152/2025' },
              { id: 'doi-tuong', label: '2. Đối tượng áp dụng' },
              { id: 'so-ke-toan', label: '3. Các sổ kế toán bắt buộc' },
              { id: 'nghia-vu-thue', label: '4. Nghĩa vụ thuế' },
              { id: 'chuyen-doi', label: '5. Chuyển đổi từ TT88/2021' },
              { id: 'luu-y', label: '6. Lưu ý thực tế' },
            ].map(item => (
              <a key={item.id} href={`#${item.id}`} className="rounded-lg px-3 py-2 text-sm text-secondary-700 no-underline hover:bg-primary-50 hover:text-primary-600">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">

          {/* Section 1 */}
          <div id="tong-quan" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">1</span>
              Tổng quan Thông tư 152/2025/TT-BTC
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Thông tư 152/2025/TT-BTC do Bộ Tài chính ban hành, hướng dẫn chế độ kế toán cho hộ kinh doanh và cá nhân kinh doanh. Thông tư này <strong>thay thế Thông tư 88/2021/TT-BTC</strong> và có hiệu lực thi hành từ ngày 01/01/2026.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-blue-50 p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">152</div>
                  <div className="text-xs text-blue-700 mt-1">Số Thông tư</div>
                </div>
                <div className="rounded-lg bg-green-50 p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">01/01/2026</div>
                  <div className="text-xs text-green-700 mt-1">Ngày hiệu lực</div>
                </div>
                <div className="rounded-lg bg-purple-50 p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">5M+</div>
                  <div className="text-xs text-purple-700 mt-1">Hộ KD áp dụng</div>
                </div>
              </div>
              <div className="text-sm text-secondary-700 space-y-2">
                <p><strong>Những điểm mới chính:</strong></p>
                <ul className="space-y-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Bổ sung quy định về chứng từ kế toán điện tử cho hộ kinh doanh</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Cập nhật mẫu sổ kế toán phù hợp với hóa đơn điện tử</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Hướng dẫn chi tiết hơn về ghi nhận doanh thu, chi phí</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Phân loại rõ hộ KD nộp thuế khoán và hộ KD nộp thuế kê khai</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div id="doi-tuong" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">2</span>
              Đối tượng áp dụng
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Thông tư 152 áp dụng cho các đối tượng sau:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 items-start rounded-lg bg-secondary-50 p-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900">Hộ kinh doanh nộp thuế theo phương pháp kê khai</p>
                    <p className="text-sm text-secondary-600 mt-1">Hộ KD có doanh thu trên 1 tỷ đồng/năm hoặc tự nguyện đăng ký kê khai thuế. Phải mở sổ kế toán đầy đủ theo quy định.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start rounded-lg bg-secondary-50 p-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900">Hộ kinh doanh nộp thuế khoán</p>
                    <p className="text-sm text-secondary-600 mt-1">Hộ KD có doanh thu từ 100 triệu đến 1 tỷ đồng/năm. Được khuyến khích (nhưng không bắt buộc) mở sổ kế toán.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start rounded-lg bg-secondary-50 p-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900">Cá nhân kinh doanh</p>
                    <p className="text-sm text-secondary-600 mt-1">Cá nhân tự mình thực hiện hoạt động kinh doanh mà không đăng ký hộ kinh doanh.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div id="so-ke-toan" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">3</span>
              Các sổ kế toán bắt buộc
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-6">
              <p className="text-secondary-700 leading-relaxed">
                Hộ kinh doanh nộp thuế theo phương pháp kê khai phải mở và ghi chép ít nhất các sổ kế toán sau:
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    code: 'S1-HKD',
                    name: 'Sổ chi tiết doanh thu',
                    desc: 'Ghi nhận toàn bộ doanh thu bán hàng, cung cấp dịch vụ theo thứ tự thời gian',
                  },
                  {
                    code: 'S2-HKD',
                    name: 'Sổ chi tiết chi phí',
                    desc: 'Ghi nhận chi phí mua hàng, chi phí hoạt động, chi phí nhân công',
                  },
                  {
                    code: 'BK1-HKD',
                    name: 'Bảng kê mua hàng hóa, dịch vụ',
                    desc: 'Liệt kê hàng hóa, dịch vụ mua vào có hóa đơn chứng từ',
                  },
                  {
                    code: 'BK2-HKD',
                    name: 'Bảng kê bán hàng hóa, dịch vụ',
                    desc: 'Liệt kê hàng hóa, dịch vụ bán ra, đối chiếu với hóa đơn đầu ra',
                  },
                  {
                    code: 'S3-HKD',
                    name: 'Sổ theo dõi TSCĐ',
                    desc: 'Theo dõi tài sản cố định, khấu hao (nếu có TSCĐ)',
                  },
                  {
                    code: 'S4-HKD',
                    name: 'Sổ quỹ tiền mặt',
                    desc: 'Theo dõi thu chi tiền mặt hàng ngày',
                  },
                ].map(book => (
                  <div key={book.code} className="rounded-lg border border-secondary-200 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-primary-600" />
                      <span className="text-xs font-mono bg-primary-50 text-primary-700 px-2 py-0.5 rounded">{book.code}</span>
                    </div>
                    <h4 className="font-semibold text-secondary-900 text-sm">{book.name}</h4>
                    <p className="text-xs text-secondary-600 mt-1">{book.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                <strong>Mẹo:</strong> Tải toàn bộ mẫu sổ kế toán tại trang{' '}
                <Link href="/mau-bieu" className="font-medium underline text-blue-700">Mẫu biểu kế toán</Link>
                . File Excel có sẵn công thức, chỉ cần nhập số liệu.
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div id="nghia-vu-thue" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">4</span>
              Nghĩa vụ thuế
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-6">
              <div>
                <h3 className="mb-3 text-lg font-semibold text-secondary-900">Thuế GTGT</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-secondary-200 bg-secondary-50">
                        <th className="px-4 py-3 text-left font-semibold text-secondary-700">Phương pháp</th>
                        <th className="px-4 py-3 text-left font-semibold text-secondary-700">Điều kiện</th>
                        <th className="px-4 py-3 text-left font-semibold text-secondary-700">Cách tính</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary-100">
                      <tr>
                        <td className="px-4 py-3 font-medium text-secondary-900">Khoán</td>
                        <td className="px-4 py-3 text-secondary-600">DT 100tr - 1 tỷ/năm</td>
                        <td className="px-4 py-3 text-secondary-600">DT x Tỷ lệ % theo ngành</td>
                      </tr>
                      <tr className="bg-secondary-50">
                        <td className="px-4 py-3 font-medium text-secondary-900">Kê khai</td>
                        <td className="px-4 py-3 text-secondary-600">DT &gt; 1 tỷ/năm hoặc tự nguyện</td>
                        <td className="px-4 py-3 text-secondary-600">DT x Tỷ lệ % (tỷ lệ trên doanh thu)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold text-secondary-900">Thuế TNCN</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-secondary-200 bg-secondary-50">
                        <th className="px-4 py-3 text-left font-semibold text-secondary-700">Lĩnh vực</th>
                        <th className="px-4 py-3 text-center font-semibold text-secondary-700">Tỷ lệ thuế TNCN</th>
                        <th className="px-4 py-3 text-center font-semibold text-secondary-700">Tỷ lệ thuế GTGT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary-100">
                      <tr><td className="px-4 py-3">Phân phối, cung cấp hàng hóa</td><td className="px-4 py-3 text-center font-medium">0.5%</td><td className="px-4 py-3 text-center font-medium">1%</td></tr>
                      <tr className="bg-secondary-50"><td className="px-4 py-3">Dịch vụ, xây dựng không bao thầu NVL</td><td className="px-4 py-3 text-center font-medium">2%</td><td className="px-4 py-3 text-center font-medium">5%</td></tr>
                      <tr><td className="px-4 py-3">Sản xuất, vận tải, xây dựng có bao thầu NVL</td><td className="px-4 py-3 text-center font-medium">1.5%</td><td className="px-4 py-3 text-center font-medium">3%</td></tr>
                      <tr className="bg-secondary-50"><td className="px-4 py-3">Hoạt động kinh doanh khác</td><td className="px-4 py-3 text-center font-medium">1%</td><td className="px-4 py-3 text-center font-medium">2%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg bg-green-50 p-4 flex gap-3">
                <Calculator className="h-5 w-5 shrink-0 text-green-600 mt-0.5" />
                <div className="text-sm text-green-800">
                  <strong>Tính nhanh:</strong>{' '}
                  <Link href="/cong-cu/tinh-thue-ho-kinh-doanh" className="font-medium underline text-green-700">
                    Công cụ tính thuế Hộ kinh doanh
                  </Link>
                  {' '}giúp bạn ước tính thuế phải nộp chỉ trong 30 giây.
                </div>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div id="chuyen-doi" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">5</span>
              Chuyển đổi từ Thông tư 88/2021
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Hộ kinh doanh đang áp dụng Thông tư 88/2021 cần lưu ý các thay đổi sau khi chuyển sang TT152/2025:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900 text-sm">Mẫu sổ kế toán mới</p>
                    <p className="text-sm text-secondary-600">Các mẫu sổ S1-HKD đến S4-HKD được cập nhật, cần chuyển đổi từ mẫu cũ sang mẫu mới trước 01/01/2026</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900 text-sm">Chứng từ kế toán điện tử</p>
                    <p className="text-sm text-secondary-600">TT152 bổ sung quy định về chứng từ điện tử, hộ KD cần chuẩn bị hạ tầng IT cơ bản (email, lưu trữ file)</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-semibold text-secondary-900 text-sm">Hóa đơn điện tử bắt buộc</p>
                    <p className="text-sm text-secondary-600">Tất cả hộ KD phải sử dụng hóa đơn điện tử. Đăng ký miễn phí qua Cổng thông tin điện tử Tổng cục Thuế</p>
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-primary-50 p-4 text-sm text-primary-800">
                <strong>Lộ trình chuyển đổi:</strong> Bắt đầu chuẩn bị từ Q3/2025, hoàn thành trước 31/12/2025. Số dư cuối kỳ TT88 sẽ là số dư đầu kỳ TT152.
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div id="luu-y" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">6</span>
              Lưu ý thực tế
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-green-50 p-4">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" /> Nên làm
                  </h4>
                  <ul className="text-sm text-green-700 space-y-1.5">
                    <li>Ghi sổ kế toán ngay khi phát sinh giao dịch</li>
                    <li>Lưu trữ hóa đơn, chứng từ ít nhất 10 năm</li>
                    <li>Sử dụng phần mềm kế toán đơn giản (Excel hoặc PM chuyên dụng)</li>
                    <li>Đối chiếu sổ kế toán với tờ khai thuế hàng quý</li>
                    <li>Tham khảo ý kiến kế toán chuyên nghiệp khi cần</li>
                  </ul>
                </div>
                <div className="rounded-lg bg-red-50 p-4">
                  <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" /> Không nên
                  </h4>
                  <ul className="text-sm text-red-700 space-y-1.5">
                    <li>Ghi chép bằng giấy tay không có hệ thống</li>
                    <li>Bỏ qua chứng từ gốc (hóa đơn, biên lai)</li>
                    <li>Trộn lẫn tài chính cá nhân và kinh doanh</li>
                    <li>Chờ đến cuối năm mới ghi sổ</li>
                    <li>Kê khai doanh thu thấp hơn thực tế</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Công cụ hỗ trợ kế toán Hộ KD</h2>
          <p className="mb-6 text-primary-100">
            Tính thuế, tải mẫu biểu và tìm phần mềm kế toán phù hợp
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/cong-cu/tinh-thue-ho-kinh-doanh" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105">
              <Calculator className="h-5 w-5" />
              Tính thuế Hộ KD
            </Link>
            <Link href="/mau-bieu" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10">
              <FileText className="h-5 w-5" />
              Tải mẫu biểu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
