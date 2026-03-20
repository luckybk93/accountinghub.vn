import {
  BUSINESS_TAX_RATES,
  TAX_EXEMPT_THRESHOLD_MONTHLY,
  type BusinessIndustry,
} from '@/data/business-tax-rates';

export interface BusinessTaxResult {
  monthlyRevenue: number;
  yearlyRevenue: number;
  vatRate: number;
  pitRate: number;
  vatAmount: number;
  pitAmount: number;
  totalTax: number;
  isExempt: boolean;
}

export function calculateBusinessTax(
  monthlyRevenue: number,
  industry: BusinessIndustry,
): BusinessTaxResult {
  const yearlyRevenue = monthlyRevenue * 12;
  const isExempt = monthlyRevenue <= TAX_EXEMPT_THRESHOLD_MONTHLY;

  const rate = BUSINESS_TAX_RATES.find(r => r.industry === industry);
  if (!rate) {
    return {
      monthlyRevenue,
      yearlyRevenue,
      vatRate: 0,
      pitRate: 0,
      vatAmount: 0,
      pitAmount: 0,
      totalTax: 0,
      isExempt: true,
    };
  }

  if (isExempt) {
    return {
      monthlyRevenue,
      yearlyRevenue,
      vatRate: rate.vatRate,
      pitRate: rate.pitRate,
      vatAmount: 0,
      pitAmount: 0,
      totalTax: 0,
      isExempt: true,
    };
  }

  const vatAmount = Math.round(monthlyRevenue * rate.vatRate);
  const pitAmount = Math.round(monthlyRevenue * rate.pitRate);

  return {
    monthlyRevenue,
    yearlyRevenue,
    vatRate: rate.vatRate,
    pitRate: rate.pitRate,
    vatAmount,
    pitAmount,
    totalTax: vatAmount + pitAmount,
    isExempt: false,
  };
}
