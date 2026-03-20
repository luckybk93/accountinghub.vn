'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/libs/I18nNavigation';
import {
  Menu,
  X,
  Calculator,
  ChevronDown,
  Receipt,
  Wallet,
  Shield,
  Building2,
  Percent,
  TrendingDown,
  FileText,
  BookOpen,
  Monitor,
  GraduationCap,
} from 'lucide-react';
import type { SupportedLocale } from '@/utils/AppConfig';
import { AppConfig } from '@/utils/AppConfig';

interface HeaderProps {
  locale: SupportedLocale;
}

const toolItems = [
  { href: '/cong-cu/tinh-thue-tncn' as const, icon: Receipt, labelKey: 'tool_tax' },
  { href: '/cong-cu/tinh-luong-gross-net' as const, icon: Wallet, labelKey: 'tool_salary' },
  { href: '/cong-cu/tinh-bhxh' as const, icon: Shield, labelKey: 'tool_insurance' },
  { href: '/cong-cu/tinh-khau-hao' as const, icon: TrendingDown, labelKey: 'tool_depreciation' },
  { href: '/cong-cu/tinh-thue-ho-kinh-doanh' as const, icon: Building2, labelKey: 'tool_business' },
  { href: '/cong-cu/tinh-vat' as const, icon: Percent, labelKey: 'tool_vat' },
];

const toolLabels: Record<string, { vi: string; en: string }> = {
  tool_tax: { vi: 'Tính thuế TNCN 2026', en: 'PIT Calculator 2026' },
  tool_salary: { vi: 'Tính lương Gross ↔ Net', en: 'Gross ↔ Net Salary' },
  tool_insurance: { vi: 'Tính BHXH/BHYT/BHTN', en: 'Insurance Calculator' },
  tool_depreciation: { vi: 'Tính khấu hao TSCĐ', en: 'Depreciation' },
  tool_business: { vi: 'Thuế Hộ kinh doanh', en: 'Business Tax' },
  tool_vat: { vi: 'Tính VAT/GTGT', en: 'VAT Calculator' },
};

export function Header({ locale }: HeaderProps) {
  const t = useTranslations('Common');
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  const navItems = [
    { href: '/mau-bieu' as const, label: t('templates'), icon: FileText },
    { href: '/huong-dan' as const, label: t('guides'), icon: BookOpen },
    { href: '/phan-mem' as const, label: t('software'), icon: Monitor },
    { href: '/khoa-hoc' as const, label: t('courses'), icon: GraduationCap },
  ];

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale as SupportedLocale });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-secondary-200 bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
            <Calculator className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-secondary-900">
            Accounting<span className="text-primary-600">Hub</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {/* Tools dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-secondary-700 hover:bg-secondary-50 hover:text-primary-600">
              <Calculator className="h-4 w-4" />
              {t('tools')}
              <ChevronDown className={`h-3 w-3 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-xl border border-secondary-200 bg-white p-2 shadow-lg">
                {toolItems.map(tool => {
                  const Icon = tool.icon;
                  const label = toolLabels[tool.labelKey]?.[locale] || tool.labelKey;
                  return (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-secondary-700 no-underline hover:bg-primary-50 hover:text-primary-700"
                    >
                      <Icon className="h-4 w-4 text-primary-500" />
                      {label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium no-underline transition-colors ${
                  pathname.startsWith(item.href)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-secondary-700 hover:bg-secondary-50 hover:text-primary-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Language + Mobile toggle */}
        <div className="flex items-center gap-2">
          <select
            value={locale}
            onChange={(e) => handleLocaleChange(e.target.value)}
            className="rounded-lg border border-secondary-200 bg-white px-2 py-1.5 text-sm font-medium text-secondary-700"
          >
            {AppConfig.locales.map(l => (
              <option key={l} value={l}>{l.toUpperCase()}</option>
            ))}
          </select>

          <button
            className="rounded-lg p-2 text-secondary-600 hover:bg-secondary-50 lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-secondary-200 bg-white px-4 py-4 lg:hidden">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-secondary-400">
            {t('tools')}
          </div>
          <div className="mb-4 space-y-1">
            {toolItems.map(tool => {
              const Icon = tool.icon;
              const label = toolLabels[tool.labelKey]?.[locale] || tool.labelKey;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-secondary-700 no-underline hover:bg-primary-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="h-4 w-4 text-primary-500" />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="border-t border-secondary-100 pt-3">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-secondary-700 no-underline hover:bg-primary-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="h-4 w-4 text-secondary-400" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
