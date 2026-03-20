import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  Target,
  Users,
  Calculator,
  BookOpen,
  Monitor,
  FileText,
  Heart,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Mail,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/ve-chung-toi' : `/${locale}/ve-chung-toi`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/ve-chung-toi`,
        en: `${baseUrl}/en/ve-chung-toi`,
      },
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Về chúng tôi' },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <span className="text-white">Về chúng tôi</span>
          </nav>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Kế toán đơn giản hơn cho{' '}
              <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">
                mọi người
              </span>
            </h1>
            <p className="mt-4 text-lg text-primary-100">
              AccountingHub.vn ra đời với sứ mệnh giúp hơn 5 triệu hộ kinh doanh, freelancer và doanh nghiệp nhỏ tại Việt Nam tiếp cận kiến thức kế toán & thuế một cách dễ hiểu nhất.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-2xl font-bold text-secondary-900 text-center">Sứ mệnh của chúng tôi</h2>
            <div className="rounded-xl border border-secondary-200 bg-white p-6 space-y-4">
              <p className="text-secondary-700 leading-relaxed">
                Tại Việt Nam, hơn <strong>5.4 triệu hộ kinh doanh</strong> và hàng triệu freelancer đang gặp khó khăn với kế toán và thuế. Các quy định thay đổi liên tục (Thông tư 152/2025, Thông tư 99/2025...), thông tin phức tạp và khó hiểu, trong khi thuê kế toán chuyên nghiệp tốn 3-10 triệu đồng/tháng.
              </p>
              <p className="text-secondary-700 leading-relaxed">
                <strong>AccountingHub.vn</strong> giải quyết vấn đề này bằng cách cung cấp:
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { icon: Calculator, title: 'Công cụ miễn phí', desc: '6+ công cụ tính thuế TNCN, lương Gross-Net, BHXH, khấu hao, VAT' },
                  { icon: BookOpen, title: 'Hướng dẫn dễ hiểu', desc: 'Bài viết từ A-Z về kế toán cho freelancer, hộ KD, DN nhỏ' },
                  { icon: FileText, title: 'Mẫu biểu sẵn dùng', desc: 'Sổ sách, hợp đồng, bảng lương theo chuẩn Thông tư mới nhất' },
                  { icon: Monitor, title: 'Review phần mềm', desc: 'So sánh khách quan MISA, Fast, Bravo giúp chọn đúng PM' },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-3 items-start">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                        <Icon className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900 text-sm">{item.title}</h3>
                        <p className="text-xs text-secondary-600 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="bg-secondary-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900 text-center">Chúng tôi phục vụ ai?</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: 'Freelancer',
                count: '2M+',
                desc: 'Designer, developer, content creator, tư vấn viên... Những người làm tự do cần hiểu về thuế TNCN, đăng ký kinh doanh.',
                color: 'bg-purple-50 text-purple-600',
              },
              {
                icon: Target,
                title: 'Hộ kinh doanh',
                count: '5.4M+',
                desc: 'Cửa hàng, quán ăn, tiệm tạp hóa, dịch vụ... Cần nắm sổ sách kế toán theo Thông tư 152/2025.',
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: Monitor,
                title: 'DN siêu nhỏ, nhỏ',
                count: '500K+',
                desc: 'Startup, công ty TNHH mới thành lập... Cần kế toán đơn giản theo Thông tư 99/2025, chọn phần mềm phù hợp.',
                color: 'bg-green-50 text-green-600',
              },
            ].map(audience => {
              const Icon = audience.icon;
              return (
                <div key={audience.title} className="rounded-xl border border-secondary-200 bg-white p-6 text-center">
                  <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${audience.color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-1 text-xl font-bold text-secondary-900">{audience.title}</h3>
                  <div className="mb-3 text-2xl font-extrabold text-primary-600">{audience.count}</div>
                  <p className="text-sm text-secondary-600 leading-relaxed">{audience.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-8 text-2xl font-bold text-secondary-900 text-center">Giá trị cốt lõi</h2>
          <div className="space-y-4">
            {[
              {
                title: 'Miễn phí & minh bạch',
                desc: 'Tất cả công cụ và hướng dẫn hoàn toàn miễn phí. Chúng tôi duy trì trang web thông qua affiliate (phần mềm, khóa học) và quảng cáo. Mọi link affiliate đều được ghi chú rõ ràng.',
              },
              {
                title: 'Chính xác & cập nhật',
                desc: 'Nội dung được cập nhật theo các thông tư, nghị định mới nhất. Công cụ tính thuế được kiểm tra chéo với quy định pháp luật hiện hành.',
              },
              {
                title: 'Dễ hiểu & thực tế',
                desc: 'Chúng tôi viết cho người không chuyên kế toán. Không dùng thuật ngữ phức tạp khi không cần thiết. Ưu tiên ví dụ thực tế và hướng dẫn từng bước.',
              },
              {
                title: 'Khách quan & trung thực',
                desc: 'Review phần mềm luôn có cả ưu và nhược điểm. Không thiên vị nhà cung cấp nào. Chọn giới thiệu dựa trên giá trị thực sự cho người dùng.',
              },
            ].map(value => (
              <div key={value.title} className="flex gap-4 items-start rounded-xl border border-secondary-200 bg-white p-5">
                <CheckCircle className="h-6 w-6 shrink-0 text-primary-600 mt-0.5" />
                <div>
                  <h3 className="font-bold text-secondary-900 mb-1">{value.title}</h3>
                  <p className="text-sm text-secondary-600 leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Heart className="mx-auto mb-4 h-10 w-10 text-accent-400" />
          <h2 className="mb-4 text-2xl font-bold text-white">Bắt đầu khám phá</h2>
          <p className="mb-6 text-primary-100">
            Sử dụng ngay các công cụ miễn phí hoặc đọc hướng dẫn kế toán phù hợp với bạn
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/cong-cu/tinh-thue-tncn"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 no-underline shadow-lg transition-transform hover:scale-105"
            >
              <Calculator className="h-5 w-5" />
              Công cụ tính thuế
            </Link>
            <Link
              href="/huong-dan"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white no-underline transition-colors hover:bg-white/10"
            >
              <BookOpen className="h-5 w-5" />
              Hướng dẫn kế toán
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h2 className="mb-4 text-xl font-bold text-secondary-900">Liên hệ</h2>
          <p className="text-sm text-secondary-600 mb-4">
            Có câu hỏi hoặc góp ý? Chúng tôi luôn sẵn sàng lắng nghe.
          </p>
          <a
            href="mailto:contact@accountinghub.vn"
            className="inline-flex items-center gap-2 rounded-lg border border-secondary-200 px-4 py-2.5 text-sm font-medium text-secondary-700 no-underline hover:border-primary-300 hover:text-primary-600 transition-colors"
          >
            <Mail className="h-4 w-4" />
            contact@accountinghub.vn
          </a>
        </div>
      </section>
    </>
  );
}
