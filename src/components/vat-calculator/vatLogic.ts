export type VatMethod = 'deduction' | 'direct';
export type VatRate = 0 | 0.05 | 0.08 | 0.10;

export interface VatDeductionResult {
  method: 'deduction';
  outputVat: number;
  inputVat: number;
  vatPayable: number;
}

export interface VatDirectResult {
  method: 'direct';
  revenue: number;
  rate: VatRate;
  priceBeforeVat: number;
  vatAmount: number;
  priceAfterVat: number;
}

export type VatResult = VatDeductionResult | VatDirectResult;

/** Phương pháp khấu trừ: VAT = Đầu ra - Đầu vào */
export function calculateVatDeduction(
  outputVat: number,
  inputVat: number,
): VatDeductionResult {
  return {
    method: 'deduction',
    outputVat,
    inputVat,
    vatPayable: Math.max(0, outputVat - inputVat),
  };
}

/** Phương pháp trực tiếp: tính VAT từ doanh thu */
export function calculateVatDirect(
  revenue: number,
  rate: VatRate,
): VatDirectResult {
  const vatAmount = Math.round(revenue * rate);
  return {
    method: 'direct',
    revenue,
    rate,
    priceBeforeVat: revenue,
    vatAmount,
    priceAfterVat: revenue + vatAmount,
  };
}
