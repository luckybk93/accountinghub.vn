import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  User,
  Calculator,
  FileText,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Calendar,
  Building2,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'FreelancerGuide' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/huong-dan/freelancer' : `/${locale}/huong-dan/freelancer`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/huong-dan/freelancer`,
        en: `${baseUrl}/en/huong-dan/freelancer`,
      },
    },
  };
}

export default async function FreelancerGuidePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'FreelancerGuide' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Hướng dẫn', item: `${baseUrl}/huong-dan` },
      { '@type': 'ListItem', position: 3, name: 'Thuế cho Freelancer' },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Hướng dẫn thuế cho Freelancer 2025-2026',
    description: 'Hướng dẫn từ A-Z về nghĩa vụ thuế cho freelancer tại Việt Nam',
    author: { '@type': 'Organization', name: 'AccountingHub.vn' },
    publisher: { '@type': 'Organization', name: 'AccountingHub.vn' },
    datePublished: '2025-06-01',
    dateModified: '2025-12-15',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <Link href="/huong-dan" className="hover:text-white no-underline text-primary-200">Hướng dẫn</Link>
            {' / '}
            <span className="text-white">Thuế cho Freelancer</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <User className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Cập nhật 2025</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Hướng dẫn thuế cho Freelancer</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Tất cả những gì freelancer cần biết về nghĩa vụ thuế: khi nào phải nộp, thuế suất bao nhiêu, và cách tối ưu thuế hợp pháp.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="border-b border-secondary-200 bg-white py-6">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary-500">Mục lục</h2>
          <nav className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { id: 'khi-nao-nop-thue', label: '1. Khi nào freelancer phải nộp thuế?' },
              { id: 'dang-ky-mst', label: '2. Đăng ký mã số thuế' },
              { id: 'thue-suat', label: '3. Thuế suất TNCN cho freelancer' },
              { id: 'thue-gtgt', label: '4. Thuế GTGT - Ngưỡng 100 triệu/năm' },
              { id: 'mo-hinh-kinh-doanh', label: '5. Chọn mô hình kinh doanh' },
              { id: 'thoi-han-nop', label: '6. Thời hạn kê khai & nộp thuế' },
            ].map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-3 py-2 text-sm text-secondary-700 no-underline hover:bg-primary-50 hover:text-primary-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="prose prose-secondary max-w-none">

            {/* Section 1 */}
            <div id="khi-nao-nop-thue" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">1</span>
                Khi nào freelancer phải nộp thuế?
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
                <p className="text-secondary-700 leading-relaxed">
                  Theo quy định hiện hành, freelancer (cá nhân có thu nhập từ hoạt động kinh doanh tự do) phải nộp thuế khi:
                </p>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <AlertCircle className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                    <p className="text-secondary-700 text-sm">
                      <strong>Doanh thu trên 100 triệu VNĐ/năm:</strong> Đây là ngưỡng doanh thu chịu thuế GTGT. Nếu tổng doanh thu trong năm dương lịch vượt 100 triệu đồng, bạn phải nộp thuế GTGT và thuế TNCN.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <AlertCircle className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                    <p className="text-secondary-700 text-sm">
                      <strong>Doanh thu dưới 100 triệu VNĐ/năm:</strong> Không phải nộp thuế GTGT nhưng vẫn có thể phải nộp thuế TNCN nếu thu nhập vượt mức giảm trừ gia cảnh (11 triệu/tháng cho bản thân + 4,4 triệu/tháng cho mỗi người phụ thuộc).
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle className="h-5 w-5 shrink-0 text-green-500 mt-0.5" />
                    <p className="text-secondary-700 text-sm">
                      <strong>Có hợp đồng lao động:</strong> Nếu bạn ký hợp đồng lao động từ 3 tháng trở lên, đơn vị trả thu nhập sẽ khấu trừ thuế tại nguồn theo biểu lũy tiến.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div id="dang-ky-mst" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">2</span>
                Đăng ký mã số thuế
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
                <p className="text-secondary-700 leading-relaxed">
                  Mọi cá nhân có phát sinh thu nhập chịu thuế đều cần có mã số thuế (MST). Quy trình đăng ký:
                </p>
                <ol className="space-y-3 text-sm text-secondary-700">
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">1</span>
                    <span><strong>Chuẩn bị hồ sơ:</strong> CMND/CCCD, hộ khẩu, tờ khai đăng ký thuế mẫu 05-ĐK-TCT</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">2</span>
                    <span><strong>Nộp hồ sơ:</strong> Tại Chi cục Thuế quận/huyện nơi cư trú hoặc đăng ký online qua Cổng thông tin điện tử Tổng cục Thuế</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">3</span>
                    <span><strong>Nhận MST:</strong> Trong vòng 3 ngày làm việc kể từ ngày nộp đủ hồ sơ hợp lệ</span>
                  </li>
                </ol>
                <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                  <strong>Lưu ý:</strong> MST cá nhân hiện nay là mã số trên CCCD gắn chip (13 số). Nếu đã có CCCD, bạn có thể dùng trực tiếp mà không cần đăng ký riêng.
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div id="thue-suat" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">3</span>
                Thuế suất TNCN cho freelancer
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-6">
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-secondary-900">
                    Trường hợp 1: Không có hợp đồng lao động (hoặc HĐ dưới 3 tháng)
                  </h3>
                  <div className="rounded-lg bg-orange-50 p-4 mb-3">
                    <p className="text-sm text-orange-800 font-medium">
                      Thuế TNCN = Doanh thu x Tỷ lệ thuế TNCN khoán
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-secondary-200 bg-secondary-50">
                          <th className="px-4 py-3 text-left font-semibold text-secondary-700">Lĩnh vực hoạt động</th>
                          <th className="px-4 py-3 text-center font-semibold text-secondary-700">Thuế TNCN</th>
                          <th className="px-4 py-3 text-center font-semibold text-secondary-700">Thuế GTGT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-secondary-100">
                        <tr>
                          <td className="px-4 py-3 text-secondary-700">Phân phối, cung cấp hàng hóa</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">0.5%</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">1%</td>
                        </tr>
                        <tr className="bg-secondary-50">
                          <td className="px-4 py-3 text-secondary-700">Dịch vụ, xây dựng (không bao thầu NVL)</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">2%</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">5%</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 text-secondary-700">Sản xuất, vận tải, dịch vụ có gắn hàng hóa, xây dựng có bao thầu NVL</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">1.5%</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">3%</td>
                        </tr>
                        <tr className="bg-secondary-50">
                          <td className="px-4 py-3 text-secondary-700">Hoạt động kinh doanh khác</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">1%</td>
                          <td className="px-4 py-3 text-center font-medium text-secondary-900">2%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-sm text-secondary-600">
                    <strong>Ví dụ:</strong> Freelancer thiết kế web, doanh thu 200 triệu/năm. Thuế TNCN = 200tr x 2% = 4 triệu. Thuế GTGT = 200tr x 5% = 10 triệu.
                  </p>
                </div>

                <div className="border-t border-secondary-200 pt-6">
                  <h3 className="mb-3 text-lg font-semibold text-secondary-900">
                    Trường hợp 2: Có hợp đồng lao động từ 3 tháng trở lên
                  </h3>
                  <p className="mb-3 text-sm text-secondary-700">
                    Áp dụng biểu thuế lũy tiến từng phần, sau khi trừ các khoản giảm trừ:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-secondary-200 bg-secondary-50">
                          <th className="px-4 py-3 text-left font-semibold text-secondary-700">Bậc</th>
                          <th className="px-4 py-3 text-left font-semibold text-secondary-700">Thu nhập tính thuế/tháng</th>
                          <th className="px-4 py-3 text-center font-semibold text-secondary-700">Thuế suất</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-secondary-100">
                        <tr><td className="px-4 py-3">1</td><td className="px-4 py-3">Đến 5 triệu</td><td className="px-4 py-3 text-center font-medium">5%</td></tr>
                        <tr className="bg-secondary-50"><td className="px-4 py-3">2</td><td className="px-4 py-3">5 - 10 triệu</td><td className="px-4 py-3 text-center font-medium">10%</td></tr>
                        <tr><td className="px-4 py-3">3</td><td className="px-4 py-3">10 - 18 triệu</td><td className="px-4 py-3 text-center font-medium">15%</td></tr>
                        <tr className="bg-secondary-50"><td className="px-4 py-3">4</td><td className="px-4 py-3">18 - 32 triệu</td><td className="px-4 py-3 text-center font-medium">20%</td></tr>
                        <tr><td className="px-4 py-3">5</td><td className="px-4 py-3">32 - 52 triệu</td><td className="px-4 py-3 text-center font-medium">25%</td></tr>
                        <tr className="bg-secondary-50"><td className="px-4 py-3">6</td><td className="px-4 py-3">52 - 80 triệu</td><td className="px-4 py-3 text-center font-medium">30%</td></tr>
                        <tr><td className="px-4 py-3">7</td><td className="px-4 py-3">Trên 80 triệu</td><td className="px-4 py-3 text-center font-medium">35%</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-lg bg-green-50 p-4 flex gap-3">
                  <Calculator className="h-5 w-5 shrink-0 text-green-600 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <strong>Tính nhanh:</strong> Sử dụng{' '}
                    <Link href="/cong-cu/tinh-thue-tncn" className="font-medium underline text-green-700">
                      Công cụ tính thuế TNCN
                    </Link>{' '}
                    để biết chính xác số thuế phải nộp.
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div id="thue-gtgt" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">4</span>
                Thuế GTGT - Ngưỡng 100 triệu/năm
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
                <p className="text-secondary-700 leading-relaxed">
                  Theo Luật Thuế GTGT, cá nhân kinh doanh có doanh thu từ 100 triệu đồng/năm trở xuống thì <strong>không phải nộp thuế GTGT</strong> và <strong>không phải nộp thuế TNCN</strong>.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                    <h4 className="font-semibold text-green-800 mb-2">Doanh thu &le; 100 triệu/năm</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>Không nộp thuế GTGT</li>
                      <li>Không nộp thuế TNCN từ kinh doanh</li>
                      <li>Không cần kê khai thuế định kỳ</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <h4 className="font-semibold text-orange-800 mb-2">Doanh thu &gt; 100 triệu/năm</h4>
                    <ul className="text-sm text-orange-700 space-y-1">
                      <li>Phải nộp thuế GTGT theo tỷ lệ khoán</li>
                      <li>Phải nộp thuế TNCN</li>
                      <li>Phải đăng ký kinh doanh</li>
                    </ul>
                  </div>
                </div>
                <div className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                  <strong>Quan trọng:</strong> Ngưỡng 100 triệu tính trên tổng doanh thu, KHÔNG phải lợi nhuận. Tức là nếu bạn nhận được tổng 100 triệu từ các khách hàng trong năm, dù chi phí nhiều hay ít, bạn vẫn chạm ngưỡng.
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div id="mo-hinh-kinh-doanh" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">5</span>
                Chọn mô hình kinh doanh phù hợp
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-secondary-200 bg-secondary-50">
                        <th className="px-4 py-3 text-left font-semibold text-secondary-700">Tiêu chí</th>
                        <th className="px-4 py-3 text-center font-semibold text-secondary-700">Cá nhân KD</th>
                        <th className="px-4 py-3 text-center font-semibold text-secondary-700">Hộ kinh doanh</th>
                        <th className="px-4 py-3 text-center font-semibold text-secondary-700">Công ty TNHH</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary-100">
                      <tr>
                        <td className="px-4 py-3 font-medium text-secondary-700">Doanh thu phù hợp</td>
                        <td className="px-4 py-3 text-center text-secondary-600">&lt; 100 triệu/năm</td>
                        <td className="px-4 py-3 text-center text-secondary-600">100tr - 1 tỷ/năm</td>
                        <td className="px-4 py-3 text-center text-secondary-600">&gt; 1 tỷ/năm</td>
                      </tr>
                      <tr className="bg-secondary-50">
                        <td className="px-4 py-3 font-medium text-secondary-700">Thuế suất TNCN</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Miễn</td>
                        <td className="px-4 py-3 text-center text-secondary-600">0.5% - 2%</td>
                        <td className="px-4 py-3 text-center text-secondary-600">20% TNDN</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-secondary-700">Kế toán</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Không cần</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Sổ sách đơn giản</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Kế toán đầy đủ</td>
                      </tr>
                      <tr className="bg-secondary-50">
                        <td className="px-4 py-3 font-medium text-secondary-700">Xuất hóa đơn</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Mua tại CQT</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Hóa đơn điện tử</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Hóa đơn điện tử</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-secondary-700">Trách nhiệm pháp lý</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Vô hạn</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Vô hạn</td>
                        <td className="px-4 py-3 text-center text-secondary-600">Hữu hạn (vốn ĐL)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 rounded-lg bg-primary-50 p-4 text-sm text-primary-800">
                  <strong>Khuyến nghị:</strong> Nếu doanh thu ổn định trên 300 triệu/năm và cần uy tín với khách hàng doanh nghiệp, nên cân nhắc thành lập công ty TNHH 1 thành viên. Chi phí thành lập chỉ khoảng 1-3 triệu đồng.
                </div>
              </div>
            </div>

            {/* Section 6 */}
            <div id="thoi-han-nop" className="mb-12 scroll-mt-20">
              <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">6</span>
                Thời hạn kê khai & nộp thuế
              </h2>
              <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex gap-3 items-start">
                    <Calendar className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-secondary-900">Kê khai theo quý</h4>
                      <p className="text-sm text-secondary-600">Chậm nhất ngày cuối cùng của tháng đầu quý tiếp theo (VD: Q1 nộp trước 30/4)</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Calendar className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-secondary-900">Quyết toán năm</h4>
                      <p className="text-sm text-secondary-600">Chậm nhất ngày cuối cùng của tháng thứ 3 kể từ ngày kết thúc năm (31/3 năm sau)</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Calendar className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-secondary-900">Thuế khoán (Hộ KD)</h4>
                      <p className="text-sm text-secondary-600">Nộp trước ngày 15/12 năm trước liền kề (kê khai doanh thu dự kiến)</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Calendar className="h-5 w-5 shrink-0 text-primary-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-secondary-900">Thu nhập vãng lai</h4>
                      <p className="text-sm text-secondary-600">Bên trả thu nhập khấu trừ tại nguồn, nộp trước ngày 20 tháng tiếp theo</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
                  <strong>Phạt chậm nộp:</strong> 0.03%/ngày trên số thuế chậm nộp. Ví dụ: chậm nộp 10 triệu trong 30 ngày = phạt 90,000đ. Ngoài ra có thể bị phạt vi phạm hành chính từ 2-25 triệu đồng.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Tính thuế TNCN ngay</h2>
          <p className="mb-6 text-primary-100">
            Sử dụng công cụ miễn phí để tính chính xác số thuế TNCN bạn cần nộp
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/cong-cu/tinh-thue-tncn"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
            >
              <Calculator className="h-5 w-5" />
              Tính thuế TNCN
            </Link>
            <Link
              href="/cong-cu/tinh-thue-ho-kinh-doanh"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10"
            >
              <Building2 className="h-5 w-5" />
              Tính thuế Hộ KD
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
