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
  Users,
  Cloud,
  Smartphone,
  Receipt,
  Shield,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Software' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/phan-mem/misa' : `/${locale}/phan-mem/misa`;

  return {
    title: 'Review MISA SME & AMIS 2025 - Ưu nhược điểm, Giá, Ai nên dùng | AccountingHub.vn',
    description: 'Đánh giá chi tiết phần mềm kế toán MISA SME và MISA AMIS: tính năng, giá từ 2.95 triệu/năm, ưu nhược điểm, phù hợp với DN nào.',
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/phan-mem/misa`,
        en: `${baseUrl}/en/phan-mem/misa`,
      },
    },
  };
}

export default async function MisaReviewPage({ params }: PageProps) {
  const { locale } = await params;
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Phần mềm', item: `${baseUrl}/phan-mem` },
      { '@type': 'ListItem', position: 3, name: 'MISA' },
    ],
  };

  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'MISA AMIS Kế toán',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Windows, iOS, Android',
    offers: { '@type': 'Offer', price: '2950000', priceCurrency: 'VND', name: 'MISA AMIS Kế toán' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.5', reviewCount: '1200', bestRating: '5' },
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
            <span className="text-white">MISA</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-500/20">
              <Monitor className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold sm:text-4xl">Review MISA SME & AMIS 2025</h1>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : i === 4 ? 'fill-yellow-400/50 text-yellow-400' : 'text-white/30'}`} />
                  ))}
                  <span className="ml-1 text-sm">4.5/5</span>
                </div>
                <span className="text-primary-200">|</span>
                <span className="text-sm text-primary-200">250,000+ khách hàng</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Tổng quan</h2>
            <p className="text-secondary-700 leading-relaxed mb-4">
              MISA là nhà cung cấp phần mềm kế toán lớn nhất Việt Nam với hơn 250,000 khách hàng. MISA cung cấp 2 dòng sản phẩm chính:
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <h3 className="font-bold text-blue-800 mb-2">MISA SME.NET</h3>
                <p className="text-sm text-blue-700">Phần mềm cài đặt trên máy tính (on-premise). Phù hợp DN muốn tự quản lý dữ liệu. Mua một lần, sử dụng lâu dài.</p>
              </div>
              <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                <h3 className="font-bold text-green-800 mb-2">MISA AMIS Kế toán</h3>
                <p className="text-sm text-green-700">Nền tảng kế toán trên đám mây (SaaS). Truy cập mọi lúc, mọi nơi. Thanh toán theo năm, luôn cập nhật mới nhất.</p>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="rounded-xl border border-secondary-200 bg-white p-6 mb-8">
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Tính năng nổi bật</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Cloud, title: 'Cloud-based', desc: 'Truy cập từ mọi thiết bị, dữ liệu đồng bộ real-time, sao lưu tự động trên đám mây' },
                { icon: Receipt, title: 'Hóa đơn điện tử', desc: 'Tích hợp sẵn phát hành hóa đơn điện tử, kết nối trực tiếp với Tổng cục Thuế' },
                { icon: Smartphone, title: 'Mobile App', desc: 'Ứng dụng di động đầy đủ chức năng: duyệt phiếu, xem báo cáo, phê duyệt chi' },
                { icon: Users, title: 'Đa người dùng', desc: 'Phân quyền chi tiết theo vai trò: kế toán trưởng, kế toán viên, giám đốc' },
                { icon: Shield, title: 'Tuân thủ pháp luật', desc: 'Cập nhật thường xuyên theo Thông tư 200, 133, 99/2025, 152/2025 mới nhất' },
                { icon: Monitor, title: '40+ báo cáo', desc: 'Báo cáo tài chính, thuế, quản trị đa dạng. Xuất Excel, PDF. Tùy biến theo nhu cầu' },
              ].map(feat => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="flex gap-3 items-start">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                      <Icon className="h-5 w-5 text-primary-600" />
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
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Bảng giá MISA AMIS 2025</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-secondary-200 p-5 text-center">
                <h3 className="font-bold text-secondary-900 mb-1">Starter</h3>
                <p className="text-xs text-secondary-500 mb-3">DN siêu nhỏ, Hộ KD</p>
                <div className="text-3xl font-extrabold text-primary-600 mb-1">Miễn phí</div>
                <p className="text-xs text-secondary-500 mb-4">1 người dùng, tính năng cơ bản</p>
                <ul className="text-xs text-secondary-600 space-y-1.5 text-left">
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Kế toán cơ bản</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> 10 hóa đơn/tháng</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Báo cáo tài chính</li>
                  <li className="flex gap-2"><XCircle className="h-3.5 w-3.5 shrink-0 text-secondary-300" /> Không tính lương</li>
                </ul>
              </div>
              <div className="rounded-lg border-2 border-primary-300 p-5 text-center ring-2 ring-primary-100">
                <span className="inline-block rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700 mb-2">Phổ biến</span>
                <h3 className="font-bold text-secondary-900 mb-1">Professional</h3>
                <p className="text-xs text-secondary-500 mb-3">DN nhỏ</p>
                <div className="text-3xl font-extrabold text-primary-600 mb-1">2.95tr</div>
                <p className="text-xs text-secondary-500 mb-4">/năm, 3 người dùng</p>
                <ul className="text-xs text-secondary-600 space-y-1.5 text-left">
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Đầy đủ kế toán</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Hóa đơn điện tử không giới hạn</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Tính lương, BHXH</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Mobile App</li>
                </ul>
              </div>
              <div className="rounded-lg border border-secondary-200 p-5 text-center">
                <h3 className="font-bold text-secondary-900 mb-1">Enterprise</h3>
                <p className="text-xs text-secondary-500 mb-3">DN vừa & lớn</p>
                <div className="text-3xl font-extrabold text-primary-600 mb-1">Liên hệ</div>
                <p className="text-xs text-secondary-500 mb-4">Tùy chỉnh theo nhu cầu</p>
                <ul className="text-xs text-secondary-600 space-y-1.5 text-left">
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Tất cả Professional</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Đa chi nhánh</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> API tích hợp</li>
                  <li className="flex gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-500" /> Hỗ trợ ưu tiên</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-8">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h2 className="mb-4 text-xl font-bold text-green-800">Ưu điểm</h2>
              <div className="space-y-3">
                {[
                  'Giao diện hiện đại, thân thiện với người mới',
                  'Hệ sinh thái đầy đủ: kế toán, bán hàng, nhân sự, CRM',
                  'Cập nhật nhanh theo thông tư mới (TT99, TT152)',
                  'Có bản miễn phí cho DN siêu nhỏ',
                  'Hỗ trợ kỹ thuật tốt: hotline, chat, email',
                  'Cộng đồng người dùng lớn, dễ tìm tài liệu hướng dẫn',
                  'Kết nối hóa đơn điện tử tích hợp sẵn',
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
                  'Chi phí bản Enterprise khá cao so với đối thủ',
                  'Gói Professional giới hạn 3 người dùng',
                  'Đôi khi chậm khi xử lý dữ liệu lớn trên cloud',
                  'Tính năng quản lý sản xuất chưa sâu bằng ERP chuyên dụng',
                  'Một số tính năng nâng cao cần mua thêm module',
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
            <h2 className="mb-4 text-2xl font-bold text-secondary-900">Ai nên dùng MISA?</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-green-50 p-4">
                <h3 className="font-semibold text-green-800 mb-2">Phù hợp</h3>
                <ul className="text-sm text-green-700 space-y-1.5">
                  <li>Hộ kinh doanh cần quản lý sổ sách</li>
                  <li>DN siêu nhỏ, nhỏ (dưới 50 nhân viên)</li>
                  <li>Freelancer có doanh thu lớn</li>
                  <li>DN dịch vụ, thương mại</li>
                  <li>Người mới bắt đầu làm kế toán</li>
                </ul>
              </div>
              <div className="rounded-lg bg-orange-50 p-4">
                <h3 className="font-semibold text-orange-800 mb-2">Cân nhắc thêm</h3>
                <ul className="text-sm text-orange-700 space-y-1.5">
                  <li>DN sản xuất quy mô vừa (nên xem Bravo)</li>
                  <li>DN cần tùy biến báo cáo phức tạp (nên xem Fast)</li>
                  <li>DN lớn trên 200 nhân viên</li>
                  <li>Tập đoàn đa quốc gia</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-center text-white">
            <h2 className="mb-3 text-2xl font-bold">Dùng thử MISA AMIS miễn phí</h2>
            <p className="mb-6 text-blue-100">
              Đăng ký tài khoản miễn phí, không cần thẻ tín dụng. Trải nghiệm đầy đủ tính năng trong 15 ngày.
            </p>
            <a
              href="https://amis.misa.vn"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-bold text-blue-700 no-underline shadow-lg transition-transform hover:scale-105"
            >
              Đăng ký dùng thử miễn phí
              <ExternalLink className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs text-blue-200">
              * Link affiliate - AccountingHub.vn có thể nhận hoa hồng khi bạn đăng ký qua link này
            </p>
          </div>

          {/* Related */}
          <div className="mt-8 flex items-center justify-between">
            <Link href="/phan-mem" className="text-sm font-medium text-primary-600 no-underline hover:underline flex items-center gap-1">
              <ArrowRight className="h-4 w-4 rotate-180" />
              Quay lại so sánh
            </Link>
            <Link href="/phan-mem/fast" className="text-sm font-medium text-primary-600 no-underline hover:underline flex items-center gap-1">
              Tiếp: Review Fast Accounting
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
