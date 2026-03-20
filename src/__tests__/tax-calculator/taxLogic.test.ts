import { describe, it, expect } from 'vitest';
import { calculatePIT } from '@/components/tax-calculator/taxLogic';

describe('calculatePIT', () => {
  it('should return tax 0 for income 0', () => {
    const result = calculatePIT(0, 0, 0);
    expect(result.taxAmount).toBe(0);
    expect(result.netIncome).toBe(0);
    expect(result.taxableIncome).toBe(0);
  });

  it('should calculate tax for 20M income, no insurance, 0 dependents', () => {
    // taxableIncome = 20M - 0 - 11M - 0 = 9M
    // bracket 1: 5M * 5% = 250K
    // bracket 2: 4M * 10% = 400K
    // total tax = 650K
    const result = calculatePIT(20_000_000, 0, 0);
    expect(result.taxableIncome).toBe(9_000_000);
    expect(result.taxAmount).toBe(650_000);
    expect(result.netIncome).toBe(20_000_000 - 0 - 650_000);
  });

  it('should calculate tax for 30M income, 3.15M insurance, 1 dependent', () => {
    // taxableIncome = 30M - 3.15M - 11M - 4.4M = 11.45M
    // bracket 1: 5M * 5% = 250K
    // bracket 2: 5M * 10% = 500K
    // bracket 3: 1.45M * 15% = 217,500
    // total tax = 967,500
    const result = calculatePIT(30_000_000, 3_150_000, 1);
    expect(result.personalDeduction).toBe(11_000_000);
    expect(result.dependentDeduction).toBe(4_400_000);
    expect(result.taxableIncome).toBe(11_450_000);
    expect(result.taxAmount).toBe(967_500);
    expect(result.netIncome).toBe(30_000_000 - 3_150_000 - 967_500);
  });

  it('should use all 7 brackets for high income (100M)', () => {
    // taxableIncome = 100M - 0 - 11M = 89M
    // bracket 1: 5M * 5% = 250K
    // bracket 2: 5M * 10% = 500K
    // bracket 3: 8M * 15% = 1.2M
    // bracket 4: 14M * 20% = 2.8M
    // bracket 5: 20M * 25% = 5M
    // bracket 6: 28M * 30% = 8.4M
    // bracket 7: 9M * 35% = 3.15M
    // total = 21.3M
    const result = calculatePIT(100_000_000, 0, 0);
    expect(result.taxableIncome).toBe(89_000_000);
    expect(result.taxAmount).toBe(21_300_000);

    // Verify all 7 brackets have entries
    expect(result.brackets).toHaveLength(7);

    // Verify the last bracket is used (taxableInBracket > 0)
    const lastBracket = result.brackets[6];
    expect(lastBracket!.taxableInBracket).toBe(9_000_000);
    expect(lastBracket!.taxAmount).toBe(3_150_000);
  });

  it('should return tax 0 when deductions exceed income', () => {
    // gross = 10M, insurance = 2M, 2 dependents
    // deduction = 11M + 8.8M + 2M = 21.8M > 10M
    const result = calculatePIT(10_000_000, 2_000_000, 2);
    expect(result.taxableIncome).toBe(0);
    expect(result.taxAmount).toBe(0);
    expect(result.netIncome).toBe(10_000_000 - 2_000_000 - 0);
  });

  it('should compute effective rate correctly', () => {
    const result = calculatePIT(20_000_000, 0, 0);
    expect(result.effectiveRate).toBeCloseTo((650_000 / 20_000_000) * 100, 2);
  });
});
