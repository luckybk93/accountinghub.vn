import type { LocalePrefixMode } from 'next-intl/routing';

const localePrefix: LocalePrefixMode = 'as-needed';

export const AppConfig = {
  name: 'AccountingHub',
  nameShort: 'AHub',
  domain: 'accountinghub.vn',
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localePrefix,

  urls: {
    home: '/',
    // Công cụ
    taxCalculator: '/cong-cu/tinh-thue-tncn',
    salaryConverter: '/cong-cu/tinh-luong-gross-net',
    insuranceCalculator: '/cong-cu/tinh-bhxh',
    depreciationCalculator: '/cong-cu/tinh-khau-hao',
    businessTax: '/cong-cu/tinh-thue-ho-kinh-doanh',
    vatCalculator: '/cong-cu/tinh-vat',
    // Nội dung
    templates: '/mau-bieu',
    guides: '/huong-dan',
    software: '/phan-mem',
    courses: '/khoa-hoc',
    about: '/ve-chung-toi',
  },

  ui: {
    itemsPerPage: 10,
    defaultTheme: 'light',
  },

  seo: {
    titleTemplate: '%s | AccountingHub.vn',
    defaultTitle: 'AccountingHub.vn - Nền tảng hỗ trợ kế toán cho Hộ KD, Freelancer & DN nhỏ',
    defaultDescription: 'Công cụ tính thuế TNCN, lương Gross-Net, BHXH, khấu hao TSCĐ miễn phí. Hướng dẫn kế toán cho hộ kinh doanh, freelancer theo Thông tư 152/2025.',
  },
} as const;

export const getLocalizedUrl = (path: string, locale: SupportedLocale): string => {
  if (locale === AppConfig.defaultLocale) {
    return path;
  }
  return `/${locale}${path}`;
};

export const getAppUrl = (): string => {
  return process.env.NEXT_PUBLIC_APP_URL || 'https://accountinghub.vn';
};

export type SupportedLocale = (typeof AppConfig.locales)[number];
