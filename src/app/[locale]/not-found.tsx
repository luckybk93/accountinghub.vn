import { Link } from '@/libs/I18nNavigation';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 text-8xl font-extrabold text-primary-200">404</div>
      <h1 className="mb-3 text-2xl font-bold text-secondary-900">
        Không tìm thấy trang
      </h1>
      <p className="mb-8 max-w-md text-secondary-500">
        Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white no-underline hover:bg-primary-700"
      >
        <Home className="h-4 w-4" />
        Về trang chủ
      </Link>
    </div>
  );
}
