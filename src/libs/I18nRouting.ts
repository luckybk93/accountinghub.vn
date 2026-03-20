import { defineRouting } from 'next-intl/routing';
import { AppConfig } from '@/utils/AppConfig';

export const routing = defineRouting({
  locales: AppConfig.locales,
  defaultLocale: AppConfig.defaultLocale,
  localePrefix: AppConfig.localePrefix,
  pathnames: {
    '/': '/',
    '/cong-cu/tinh-thue-tncn': {
      vi: '/cong-cu/tinh-thue-tncn',
      en: '/tools/income-tax',
    },
    '/cong-cu/tinh-luong-gross-net': {
      vi: '/cong-cu/tinh-luong-gross-net',
      en: '/tools/salary-converter',
    },
    '/cong-cu/tinh-bhxh': {
      vi: '/cong-cu/tinh-bhxh',
      en: '/tools/social-insurance',
    },
    '/cong-cu/tinh-khau-hao': {
      vi: '/cong-cu/tinh-khau-hao',
      en: '/tools/depreciation',
    },
    '/cong-cu/tinh-thue-ho-kinh-doanh': {
      vi: '/cong-cu/tinh-thue-ho-kinh-doanh',
      en: '/tools/business-tax',
    },
    '/cong-cu/tinh-vat': {
      vi: '/cong-cu/tinh-vat',
      en: '/tools/vat-calculator',
    },
    '/mau-bieu': {
      vi: '/mau-bieu',
      en: '/templates',
    },
    '/huong-dan': {
      vi: '/huong-dan',
      en: '/guides',
    },
    '/huong-dan/freelancer': {
      vi: '/huong-dan/freelancer',
      en: '/guides/freelancer',
    },
    '/huong-dan/ho-kinh-doanh': {
      vi: '/huong-dan/ho-kinh-doanh',
      en: '/guides/household-business',
    },
    '/huong-dan/doanh-nghiep-nho': {
      vi: '/huong-dan/doanh-nghiep-nho',
      en: '/guides/small-business',
    },
    '/phan-mem': {
      vi: '/phan-mem',
      en: '/software',
    },
    '/phan-mem/misa': {
      vi: '/phan-mem/misa',
      en: '/software/misa',
    },
    '/phan-mem/fast': {
      vi: '/phan-mem/fast',
      en: '/software/fast',
    },
    '/phan-mem/bravo': {
      vi: '/phan-mem/bravo',
      en: '/software/bravo',
    },
    '/khoa-hoc': {
      vi: '/khoa-hoc',
      en: '/courses',
    },
    '/ve-chung-toi': {
      vi: '/ve-chung-toi',
      en: '/about',
    },
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
