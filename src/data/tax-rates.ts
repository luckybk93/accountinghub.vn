/** Biểu thuế TNCN lũy tiến từng phần 7 bậc */
export const TAX_BRACKETS = [
  { from: 0, to: 5_000_000, rate: 0.05 },
  { from: 5_000_000, to: 10_000_000, rate: 0.10 },
  { from: 10_000_000, to: 18_000_000, rate: 0.15 },
  { from: 18_000_000, to: 32_000_000, rate: 0.20 },
  { from: 32_000_000, to: 52_000_000, rate: 0.25 },
  { from: 52_000_000, to: 80_000_000, rate: 0.30 },
  { from: 80_000_000, to: Infinity, rate: 0.35 },
] as const;

/** Mức giảm trừ gia cảnh (VNĐ/tháng) */
export const PERSONAL_DEDUCTION = 11_000_000;
export const DEPENDENT_DEDUCTION = 4_400_000;

/** Thuế suất TNCN cho cá nhân không ký HĐLĐ (freelancer < 3 tháng) */
export const FLAT_PIT_RATE = 0.10;

/** Ngưỡng doanh thu miễn thuế cho hộ KD / cá nhân KD (VNĐ/năm) */
export const BUSINESS_TAX_THRESHOLD = 100_000_000;
