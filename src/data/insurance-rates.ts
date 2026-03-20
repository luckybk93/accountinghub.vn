/** Tỷ lệ đóng bảo hiểm bắt buộc 2026 */

// Người lao động đóng
export const EMPLOYEE_RATES = {
  bhxh: 0.08,    // Bảo hiểm xã hội 8%
  bhyt: 0.015,   // Bảo hiểm y tế 1.5%
  bhtn: 0.01,    // Bảo hiểm thất nghiệp 1%
} as const;

// Doanh nghiệp đóng
export const EMPLOYER_RATES = {
  bhxh: 0.175,   // BHXH 17.5% (ốm đau 3%, thai sản 2%, hưu trí-tử tuất 14%, TNLĐ-BNN 0.5%)
  bhyt: 0.03,    // BHYT 3%
  bhtn: 0.01,    // BHTN 1%
} as const;

export const TOTAL_EMPLOYEE_RATE = EMPLOYEE_RATES.bhxh + EMPLOYEE_RATES.bhyt + EMPLOYEE_RATES.bhtn; // 10.5%
export const TOTAL_EMPLOYER_RATE = EMPLOYER_RATES.bhxh + EMPLOYER_RATES.bhyt + EMPLOYER_RATES.bhtn; // 21.5%

/** Mức lương tối thiểu vùng 2026 (VNĐ/tháng) */
export const MINIMUM_WAGES = {
  region1: 4_960_000,
  region2: 4_410_000,
  region3: 3_860_000,
  region4: 3_450_000,
} as const;

/** Mức trần đóng BHXH = 20 lần lương cơ sở */
export const BASE_SALARY = 2_340_000; // Lương cơ sở 2026
export const BHXH_CEILING = BASE_SALARY * 20; // 46.800.000

/** Mức trần đóng BHTN = 20 lần lương tối thiểu vùng */
export const getBHTNCeiling = (region: keyof typeof MINIMUM_WAGES): number => {
  return MINIMUM_WAGES[region] * 20;
};
