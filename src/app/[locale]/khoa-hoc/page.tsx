import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/libs/I18nNavigation';
import { getAppUrl } from '@/utils/AppConfig';
import type { SupportedLocale } from '@/utils/AppConfig';
import {
  GraduationCap,
  Star,
  Clock,
  Users,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ locale: SupportedLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Courses' });
  const baseUrl = getAppUrl();
  const path = locale === 'vi' ? '/khoa-hoc' : `/${locale}/khoa-hoc`;

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: {
      canonical: `${baseUrl}${path}`,
      languages: {
        vi: `${baseUrl}/khoa-hoc`,
        en: `${baseUrl}/en/khoa-hoc`,
      },
    },
  };
}

export default async function CoursesPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Courses' });
  const baseUrl = getAppUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Khóa học kế toán' },
    ],
  };

  const unicaCourses = [
    {
      title: 'Kế toán thuế từ A đến Z',
      instructor: 'Ths. Nguyễn Văn A',
      rating: 4.7,
      students: 3200,
      duration: '12 giờ',
      originalPrice: '1,200,000đ',
      salePrice: '499,000đ',
      topics: ['Thuế TNCN', 'Thuế GTGT', 'Thuế TNDN', 'Kê khai & quyết toán'],
      link: '#',
      badge: 'Bestseller',
    },
    {
      title: 'Kế toán cho Hộ kinh doanh theo TT152/2025',
      instructor: 'ThS. Trần Thị B',
      rating: 4.8,
      students: 1800,
      duration: '8 giờ',
      originalPrice: '990,000đ',
      salePrice: '399,000đ',
      topics: ['Sổ sách HKD', 'Thuế khoán', 'Hóa đơn điện tử', 'Báo cáo thuế'],
      link: '#',
      badge: 'Mới',
    },
    {
      title: 'Excel cho kế toán - Từ cơ bản đến nâng cao',
      instructor: 'Nguyễn Văn C',
      rating: 4.6,
      students: 5400,
      duration: '15 giờ',
      originalPrice: '1,500,000đ',
      salePrice: '599,000đ',
      topics: ['Hàm kế toán', 'Pivot Table', 'VLOOKUP/XLOOKUP', 'Dashboard báo cáo'],
      link: '#',
      badge: null,
    },
    {
      title: 'Lương & BHXH thực hành',
      instructor: 'ThS. Lê Thị D',
      rating: 4.5,
      students: 2100,
      duration: '10 giờ',
      originalPrice: '1,100,000đ',
      salePrice: '449,000đ',
      topics: ['Tính lương Gross-Net', 'BHXH, BHYT, BHTN', 'Thuế TNCN từ lương', 'Quyết toán năm'],
      link: '#',
      badge: null,
    },
  ];

  const kynaCourses = [
    {
      title: 'Kế toán tổng hợp thực hành',
      instructor: 'Kế toán trưởng E',
      rating: 4.6,
      students: 4500,
      duration: '20 giờ',
      originalPrice: '1,800,000đ',
      salePrice: '699,000đ',
      topics: ['Định khoản kế toán', 'Lập BCTC', 'Sử dụng MISA', 'Thực hành DN thực tế'],
      link: '#',
      badge: 'Hot',
    },
    {
      title: 'Kế toán DN siêu nhỏ theo TT99/2025',
      instructor: 'ThS. Phạm Văn F',
      rating: 4.4,
      students: 980,
      duration: '6 giờ',
      originalPrice: '800,000đ',
      salePrice: '349,000đ',
      topics: ['Hệ thống TK đơn giản', 'Ghi sổ đơn', 'BCTC đơn giản', 'Phần mềm kế toán'],
      link: '#',
      badge: 'Mới',
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-primary-200">
            <Link href="/" className="hover:text-white no-underline text-primary-200">Trang chủ</Link>
            {' / '}
            <span className="text-white">Khóa học kế toán</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="h-6 w-6 text-accent-400" />
            <span className="text-sm text-accent-400 font-medium">Khuyến mãi đến 60%</span>
          </div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Khóa học kế toán online</h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            Tuyển chọn các khóa học kế toán chất lượng từ Unica và Kyna. Học mọi lúc mọi nơi, nhận chứng chỉ hoàn thành, có video bài giảng trọn đời.
          </p>
        </div>
      </section>

      {/* Unica Courses */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900">Khóa học từ Unica</h2>
              <p className="text-sm text-secondary-500 mt-1">Nền tảng học online lớn nhất Việt Nam - Hoa hồng affiliate 30-60%</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              <Award className="h-3.5 w-3.5" />
              Đối tác chính thức
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {unicaCourses.map(course => (
              <div key={course.title} className="group relative rounded-xl border border-secondary-200 bg-white shadow-sm transition-all hover:shadow-md overflow-hidden">
                {course.badge && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {course.badge}
                  </span>
                )}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 text-center">
                  <GraduationCap className="mx-auto h-10 w-10 text-blue-600" />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-sm font-bold text-secondary-900 line-clamp-2">{course.title}</h3>
                  <p className="mb-2 text-xs text-secondary-500">{course.instructor}</p>
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium text-secondary-700">{course.rating}</span>
                    </div>
                    <span className="text-xs text-secondary-400">|</span>
                    <span className="text-xs text-secondary-500 flex items-center gap-1">
                      <Users className="h-3 w-3" /> {course.students.toLocaleString()}
                    </span>
                    <span className="text-xs text-secondary-400">|</span>
                    <span className="text-xs text-secondary-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {course.duration}
                    </span>
                  </div>
                  <div className="mb-3 space-y-1">
                    {course.topics.map(topic => (
                      <div key={topic} className="flex items-center gap-1.5 text-xs text-secondary-600">
                        <CheckCircle className="h-3 w-3 shrink-0 text-green-500" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-primary-600">{course.salePrice}</span>
                    <span className="text-xs text-secondary-400 line-through">{course.originalPrice}</span>
                  </div>
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="block w-full rounded-lg bg-primary-600 py-2 text-center text-sm font-semibold text-white no-underline hover:bg-primary-700 transition-colors"
                  >
                    Xem khóa học
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kyna Courses */}
      <section className="bg-secondary-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900">Khóa học từ Kyna</h2>
              <p className="text-sm text-secondary-500 mt-1">Nền tảng đào tạo kỹ năng hàng đầu - Hoa hồng affiliate 40%</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <Award className="h-3.5 w-3.5" />
              Đối tác chính thức
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {kynaCourses.map(course => (
              <div key={course.title} className="group relative rounded-xl border border-secondary-200 bg-white shadow-sm transition-all hover:shadow-md overflow-hidden">
                {course.badge && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {course.badge}
                  </span>
                )}
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 text-center">
                  <BookOpen className="mx-auto h-10 w-10 text-green-600" />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-sm font-bold text-secondary-900 line-clamp-2">{course.title}</h3>
                  <p className="mb-2 text-xs text-secondary-500">{course.instructor}</p>
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium text-secondary-700">{course.rating}</span>
                    </div>
                    <span className="text-xs text-secondary-400">|</span>
                    <span className="text-xs text-secondary-500 flex items-center gap-1">
                      <Users className="h-3 w-3" /> {course.students.toLocaleString()}
                    </span>
                    <span className="text-xs text-secondary-400">|</span>
                    <span className="text-xs text-secondary-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {course.duration}
                    </span>
                  </div>
                  <div className="mb-3 space-y-1">
                    {course.topics.map(topic => (
                      <div key={topic} className="flex items-center gap-1.5 text-xs text-secondary-600">
                        <CheckCircle className="h-3 w-3 shrink-0 text-green-500" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-primary-600">{course.salePrice}</span>
                    <span className="text-xs text-secondary-400 line-through">{course.originalPrice}</span>
                  </div>
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="block w-full rounded-lg bg-green-600 py-2 text-center text-sm font-semibold text-white no-underline hover:bg-green-700 transition-colors"
                  >
                    Xem khóa học
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why learn */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-secondary-900 text-center">Tại sao nên học kế toán online?</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Clock, title: 'Học mọi lúc', desc: 'Video bài giảng trọn đời, học theo tốc độ riêng. Xem lại không giới hạn.' },
              { icon: Award, title: 'Chứng chỉ', desc: 'Nhận chứng chỉ hoàn thành khóa học, bổ sung vào CV chuyên nghiệp.' },
              { icon: GraduationCap, title: 'Thực hành', desc: 'Bài tập thực hành với số liệu thực tế, file Excel mẫu đi kèm.' },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-secondary-200 bg-white p-5 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="mb-2 font-semibold text-secondary-900">{item.title}</h3>
                  <p className="text-sm text-secondary-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <section className="border-t border-secondary-200 bg-secondary-50 py-8">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-xs text-secondary-500 leading-relaxed">
            <strong>Minh bạch:</strong> AccountingHub.vn là đối tác affiliate của Unica (hoa hồng 30-60%) và Kyna (hoa hồng 40%).
            Khi bạn mua khóa học qua link trên trang này, chúng tôi có thể nhận một khoản hoa hồng nhỏ mà không ảnh hưởng đến giá bạn phải trả.
            Chúng tôi chỉ giới thiệu khóa học mà chúng tôi đã review và đánh giá chất lượng.
          </p>
        </div>
      </section>
    </>
  );
}
