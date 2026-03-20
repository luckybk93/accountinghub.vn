import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Briefcase,
  BookOpen,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Building2,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'SmallBusinessGuide' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/huong-dan/doanh-nghiep-nho' : `/${locale}/huong-dan/doanh-nghiep-nho`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/huong-dan/doanh-nghiep-nho`,
        en: `${baseUrl}/en/huong-dan/doanh-nghiep-nho`,
      },
    },
  };
}

export default async function SmallBusinessGuidePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'SmallBusinessGuide' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Hướng dẫn', item: `${baseUrl}/huong-dan` },
      { '@type': 'ListItem', position: 3, name: 'Kế toán DN nhỏ' },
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
            <span className="text-white">Kế toán DN siêu nhỏ, nhỏ</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Thông tư 99/2025/TT-BTC</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Kế toán DN siêu nhỏ, nhỏ theo Thông tư 99/2025</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Hướng dẫn toàn diện về chế độ kế toán đơn giản cho doanh nghiệp siêu nhỏ và nhỏ theo Thông tư 99/2025/TT-BTC.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="border-b border-secondary-200 bg-white py-6">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary-500">Mục lục</h2>
          <nav className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { id: 'tong-quan', label: '1. Tổng quan Thông tư 99/2025' },
              { id: 'phan-loai', label: '2. Phân loại DN siêu nhỏ, nhỏ' },
              { id: 'he-thong-tai-khoan', label: '3. Hệ thống tài khoản đơn giản' },
              { id: 'ghi-so', label: '4. Lựa chọn ghi sổ đơn / kép' },
              { id: 'bao-cao-tai-chinh', label: '5. Báo cáo tài chính đơn giản' },
              { id: 'phan-mem', label: '6. Phần mềm kế toán phù hợp' },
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
              Tổng quan Thông tư 99/2025/TT-BTC
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Thông tư 99/2025/TT-BTC hướng dẫn chế độ kế toán cho doanh nghiệp siêu nhỏ và doanh nghiệp nhỏ. Đây là bước tiến quan trọng trong việc đơn giản hóa thủ tục kế toán, giảm gánh nặng cho DN quy mô nhỏ.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-blue-50 p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">99</div>
                  <div className="text-xs text-blue-700 mt-1">Số Thông tư</div>
                </div>
                <div className="rounded-lg bg-green-50 p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">01/01/2026</div>
                  <div className="text-xs text-green-700 mt-1">Ngày hiệu lực</div>
                </div>
                <div className="rounded-lg bg-purple-50 p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">500K+</div>
                  <div className="text-xs text-purple-700 mt-1">DN áp dụng</div>
                </div>
              </div>
              <div className="text-sm text-secondary-700">
                <p className="mb-2"><strong>Thay thế:</strong> Phần dành cho DN siêu nhỏ trong Thông tư 132/2018/TT-BTC và phần dành cho DN nhỏ trong Thông tư 133/2016/TT-BTC.</p>
                <p><strong>Điểm nổi bật:</strong></p>
                <ul className="space-y-2 mt-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Hệ thống tài khoản rút gọn: chỉ 20-30 tài khoản thay vì hàng trăm</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>DN siêu nhỏ được chọn ghi sổ đơn (không cần ghi sổ kép)</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Báo cáo tài chính đơn giản: chỉ cần 2 mẫu báo cáo cơ bản</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" />
                    <span>Cho phép sử dụng phần mềm kế toán đơn giản hoặc Excel</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div id="phan-loai" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">2</span>
              Phân loại DN siêu nhỏ và DN nhỏ
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-6">
              <p className="text-secondary-700 leading-relaxed">
                Theo Nghị định 80/2021/NĐ-CP, doanh nghiệp được phân loại dựa trên ngành nghề, số lao động và doanh thu/tổng nguồn vốn:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-secondary-200 bg-secondary-50">
                      <th className="px-4 py-3 text-left font-semibold text-secondary-700">Tiêu chí</th>
                      <th className="px-4 py-3 text-center font-semibold text-secondary-700">DN siêu nhỏ</th>
                      <th className="px-4 py-3 text-center font-semibold text-secondary-700">DN nhỏ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-secondary-100">
                    <tr>
                      <td className="px-4 py-3 font-medium text-secondary-700">Lao động (Thương mại, DV)</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 10 người</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 50 người</td>
                    </tr>
                    <tr className="bg-secondary-50">
                      <td className="px-4 py-3 font-medium text-secondary-700">Doanh thu (Thương mại, DV)</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 10 tỷ/năm</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 100 tỷ/năm</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-secondary-700">Lao động (SX, XD)</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 10 người</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 100 người</td>
                    </tr>
                    <tr className="bg-secondary-50">
                      <td className="px-4 py-3 font-medium text-secondary-700">Doanh thu (SX, XD)</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 3 tỷ/năm</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 50 tỷ/năm</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-secondary-700">Tổng nguồn vốn (SX, XD)</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 3 tỷ</td>
                      <td className="px-4 py-3 text-center text-secondary-600">&le; 20 tỷ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                <strong>Lưu ý:</strong> DN phải đáp ứng <strong>đồng thời</strong> cả tiêu chí lao động VÀ doanh thu (hoặc tổng nguồn vốn) để được xếp loại tương ứng.
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div id="he-thong-tai-khoan" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">3</span>
              Hệ thống tài khoản đơn giản
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Thông tư 99 quy định hệ thống tài khoản kế toán rút gọn cho DN siêu nhỏ và nhỏ. So với TT133/2016 (có hàng trăm tài khoản), hệ thống mới chỉ có khoảng 20-30 tài khoản chính:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { code: '111', name: 'Tiền mặt' },
                  { code: '112', name: 'Tiền gửi ngân hàng' },
                  { code: '131', name: 'Phải thu khách hàng' },
                  { code: '152', name: 'Nguyên vật liệu' },
                  { code: '155', name: 'Thành phẩm' },
                  { code: '156', name: 'Hàng hóa' },
                  { code: '211', name: 'Tài sản cố định' },
                  { code: '214', name: 'Hao mòn TSCĐ' },
                  { code: '331', name: 'Phải trả người bán' },
                  { code: '334', name: 'Phải trả người lao động' },
                  { code: '411', name: 'Vốn chủ sở hữu' },
                  { code: '511', name: 'Doanh thu' },
                  { code: '632', name: 'Giá vốn hàng bán' },
                  { code: '642', name: 'Chi phí quản lý' },
                  { code: '711', name: 'Thu nhập khác' },
                  { code: '821', name: 'Chi phí thuế TNDN' },
                ].map(acc => (
                  <div key={acc.code} className="flex items-center gap-3 rounded-lg bg-secondary-50 px-4 py-2.5">
                    <span className="font-mono text-sm font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">{acc.code}</span>
                    <span className="text-sm text-secondary-700">{acc.name}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                <strong>Lợi ích:</strong> Hệ thống tài khoản rút gọn giúp chủ DN nhỏ có thể tự làm kế toán mà không cần thuê kế toán chuyên nghiệp. Tiết kiệm 3-5 triệu đồng/tháng chi phí kế toán.
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div id="ghi-so" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">4</span>
              Lựa chọn ghi sổ đơn / ghi sổ kép
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-6">
              <p className="text-secondary-700 leading-relaxed">
                Điểm đặc biệt của TT99/2025 là cho phép DN siêu nhỏ lựa chọn giữa ghi sổ đơn và ghi sổ kép:
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-green-200 p-5">
                  <h3 className="font-bold text-green-800 mb-3 text-lg">Ghi sổ đơn</h3>
                  <p className="text-sm text-secondary-600 mb-3">Phù hợp DN siêu nhỏ, ít giao dịch</p>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Đơn giản, dễ thực hiện</li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Không cần kiến thức kế toán sâu</li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Ghi nhận thu - chi theo thời gian</li>
                    <li className="flex gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-orange-500 mt-0.5" /> Khó kiểm soát công nợ phức tạp</li>
                    <li className="flex gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-orange-500 mt-0.5" /> Không lập được BCTC đầy đủ</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-blue-200 p-5">
                  <h3 className="font-bold text-blue-800 mb-3 text-lg">Ghi sổ kép</h3>
                  <p className="text-sm text-secondary-600 mb-3">Phù hợp DN nhỏ, có kế toán</p>
                  <ul className="text-sm text-secondary-700 space-y-2">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Quản lý tài chính chính xác</li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Kiểm soát công nợ, tồn kho</li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Lập BCTC đầy đủ cho ngân hàng</li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 shrink-0 text-green-500 mt-0.5" /> Dễ nâng cấp khi DN phát triển</li>
                    <li className="flex gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-orange-500 mt-0.5" /> Cần kiến thức kế toán cơ bản</li>
                  </ul>
                </div>
              </div>
              <div className="rounded-lg bg-primary-50 p-4 text-sm text-primary-800">
                <strong>Khuyến nghị:</strong> Nếu DN có ý định vay vốn ngân hàng hoặc mở rộng quy mô, nên chọn ghi sổ kép ngay từ đầu. Ngân hàng yêu cầu BCTC đầy đủ khi xét duyệt hồ sơ vay.
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div id="bao-cao-tai-chinh" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">5</span>
              Báo cáo tài chính đơn giản
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                DN siêu nhỏ và nhỏ theo TT99 chỉ cần lập các báo cáo tài chính tối thiểu:
              </p>
              <div className="space-y-4">
                <div className="rounded-lg border border-secondary-200 p-4">
                  <h4 className="font-semibold text-secondary-900 flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary-600" />
                    Bảng cân đối kế toán (Mẫu B01-DNSN)
                  </h4>
                  <p className="text-sm text-secondary-600">
                    Phản ánh tổng quát tình hình tài sản, nợ phải trả và vốn chủ sở hữu tại thời điểm lập báo cáo. Mẫu đơn giản chỉ có khoảng 15-20 dòng thay vì 50+ dòng của DN lớn.
                  </p>
                </div>
                <div className="rounded-lg border border-secondary-200 p-4">
                  <h4 className="font-semibold text-secondary-900 flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary-600" />
                    Báo cáo kết quả kinh doanh (Mẫu B02-DNSN)
                  </h4>
                  <p className="text-sm text-secondary-600">
                    Phản ánh doanh thu, chi phí và lợi nhuận trong kỳ kế toán. Đơn giản hóa thành 5-7 dòng chính: doanh thu, giá vốn, chi phí quản lý, thu nhập khác, thuế TNDN, lợi nhuận sau thuế.
                  </p>
                </div>
                <div className="rounded-lg border border-secondary-200 p-4">
                  <h4 className="font-semibold text-secondary-900 flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary-600" />
                    Thuyết minh báo cáo tài chính (tùy chọn)
                  </h4>
                  <p className="text-sm text-secondary-600">
                    DN siêu nhỏ không bắt buộc lập thuyết minh BCTC. DN nhỏ chỉ cần thuyết minh các nội dung cơ bản: chính sách kế toán, chi tiết các khoản mục trọng yếu.
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-green-50 p-4 text-sm text-green-800">
                <strong>So sánh:</strong> DN theo TT200 phải lập 4 báo cáo + thuyết minh (tổng hàng chục trang). DN theo TT99 chỉ cần 2 báo cáo đơn giản (2-3 trang).
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div id="phan-mem" className="mb-12 scroll-mt-20">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-sm font-bold text-primary-600">6</span>
              Phần mềm kế toán phù hợp
            </h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                DN siêu nhỏ và nhỏ có nhiều lựa chọn phần mềm kế toán phù hợp với ngân sách:
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Link href="/phan-mem/misa" className="rounded-lg border border-secondary-200 p-4 no-underline hover:border-primary-300 hover:shadow-md transition-all group">
                  <h4 className="font-semibold text-secondary-900">MISA AMIS</h4>
                  <p className="text-sm text-secondary-600 mt-1">Từ 2.95 triệu/năm. Phổ biến nhất VN.</p>
                  <span className="text-xs text-primary-600 font-medium group-hover:underline mt-2 inline-block">Xem review →</span>
                </Link>
                <Link href="/phan-mem/fast" className="rounded-lg border border-secondary-200 p-4 no-underline hover:border-primary-300 hover:shadow-md transition-all group">
                  <h4 className="font-semibold text-secondary-900">Fast Accounting</h4>
                  <p className="text-sm text-secondary-600 mt-1">8000+ khách hàng. Báo cáo mạnh.</p>
                  <span className="text-xs text-primary-600 font-medium group-hover:underline mt-2 inline-block">Xem review →</span>
                </Link>
                <Link href="/phan-mem/bravo" className="rounded-lg border border-secondary-200 p-4 no-underline hover:border-primary-300 hover:shadow-md transition-all group">
                  <h4 className="font-semibold text-secondary-900">Bravo</h4>
                  <p className="text-sm text-secondary-600 mt-1">3600+ DN. Tích hợp ERP.</p>
                  <span className="text-xs text-primary-600 font-medium group-hover:underline mt-2 inline-block">Xem review →</span>
                </Link>
              </div>
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                <strong>Xem so sánh chi tiết:</strong>{' '}
                <Link href="/phan-mem" className="font-medium underline text-blue-700">
                  So sánh phần mềm kế toán MISA vs Fast vs Bravo
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Bắt đầu với kế toán DN nhỏ</h2>
          <p className="mb-6 text-primary-100">
            Tải mẫu biểu kế toán và sử dụng công cụ tính thuế miễn phí
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/mau-bieu" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105">
              <FileText className="h-5 w-5" />
              Tải mẫu biểu
            </Link>
            <Link href="/phan-mem" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10">
              So sánh phần mềm
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
