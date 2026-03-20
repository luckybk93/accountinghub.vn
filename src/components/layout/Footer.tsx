'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/libs/I18nNavigation';
import { Calculator } from 'lucide-react';

export function Footer() {
  const t = useTranslations('Common');

  return (
    <footer className="border-t border-secondary-200 bg-secondary-900 text-secondary-300">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                <Calculator className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Accounting<span className="text-primary-400">Hub</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">{t('footer_description')}</p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer_tools')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/cong-cu/tinh-thue-tncn" className="text-secondary-400 no-underline hover:text-white">Tính thuế TNCN</Link></li>
              <li><Link href="/cong-cu/tinh-luong-gross-net" className="text-secondary-400 no-underline hover:text-white">Tính lương Gross-Net</Link></li>
              <li><Link href="/cong-cu/tinh-bhxh" className="text-secondary-400 no-underline hover:text-white">Tính BHXH/BHYT</Link></li>
              <li><Link href="/cong-cu/tinh-khau-hao" className="text-secondary-400 no-underline hover:text-white">Tính khấu hao TSCĐ</Link></li>
              <li><Link href="/cong-cu/tinh-thue-ho-kinh-doanh" className="text-secondary-400 no-underline hover:text-white">Thuế Hộ KD</Link></li>
              <li><Link href="/cong-cu/tinh-vat" className="text-secondary-400 no-underline hover:text-white">Tính VAT</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer_resources')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/mau-bieu" className="text-secondary-400 no-underline hover:text-white">Mẫu biểu kế toán</Link></li>
              <li><Link href="/huong-dan/freelancer" className="text-secondary-400 no-underline hover:text-white">Thuế cho Freelancer</Link></li>
              <li><Link href="/huong-dan/ho-kinh-doanh" className="text-secondary-400 no-underline hover:text-white">Kế toán Hộ KD</Link></li>
              <li><Link href="/huong-dan/doanh-nghiep-nho" className="text-secondary-400 no-underline hover:text-white">DN siêu nhỏ & nhỏ</Link></li>
              <li><Link href="/phan-mem" className="text-secondary-400 no-underline hover:text-white">So sánh phần mềm</Link></li>
              <li><Link href="/khoa-hoc" className="text-secondary-400 no-underline hover:text-white">Khóa học online</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t('footer_about')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/ve-chung-toi" className="text-secondary-400 no-underline hover:text-white">Về chúng tôi</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-secondary-800 pt-6">
          <p className="text-center text-xs text-secondary-500">
            {t('footer_copyright')}
          </p>
          <p className="mt-2 text-center text-xs text-secondary-600">
            {t('footer_disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  );
}
