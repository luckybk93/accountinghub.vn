/**
 * Thuế suất cho Hộ kinh doanh / Cá nhân kinh doanh
 * Theo Thông tư 152/2025/TT-BTC
 */

export type BusinessIndustry = 'distribution' | 'service' | 'production' | 'other';

export interface BusinessTaxRate {
  industry: BusinessIndustry;
  vatRate: number;
  pitRate: number;
  label: {
    vi: string;
    en: string;
  };
}

export const BUSINESS_TAX_RATES: BusinessTaxRate[] = [
  {
    industry: 'distribution',
    vatRate: 0.01,   // 1%
    pitRate: 0.005,  // 0.5%
    label: {
      vi: 'Phân phối, cung cấp hàng hóa',
      en: 'Distribution, goods supply',
    },
  },
  {
    industry: 'service',
    vatRate: 0.05,   // 5%
    pitRate: 0.02,   // 2%
    label: {
      vi: 'Dịch vụ, xây dựng (không bao thầu NVL)',
      en: 'Services, construction (excl. materials)',
    },
  },
  {
    industry: 'production',
    vatRate: 0.03,   // 3%
    pitRate: 0.015,  // 1.5%
    label: {
      vi: 'Sản xuất, vận tải, dịch vụ có gắn với hàng hóa, xây dựng có bao thầu NVL',
      en: 'Manufacturing, transport, services with goods, construction with materials',
    },
  },
  {
    industry: 'other',
    vatRate: 0.02,   // 2%
    pitRate: 0.01,   // 1%
    label: {
      vi: 'Hoạt động kinh doanh khác',
      en: 'Other business activities',
    },
  },
];

/** Ngưỡng doanh thu miễn thuế: 100 triệu/năm */
export const TAX_EXEMPT_THRESHOLD_YEARLY = 100_000_000;
export const TAX_EXEMPT_THRESHOLD_MONTHLY = TAX_EXEMPT_THRESHOLD_YEARLY / 12;
