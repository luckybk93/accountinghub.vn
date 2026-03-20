import { describe, it, expect } from 'vitest';
import { calculateDepreciation } from '@/components/depreciation-calculator/depreciationLogic';

describe('calculateDepreciation - straight line', () => {
  it('should calculate 20M/year for 100M over 5 years', () => {
    const result = calculateDepreciation('straight', 100_000_000, 5);
    expect(result.annualDepreciation).toBe(20_000_000);
    expect(result.monthlyDepreciation).toBe(Math.round(20_000_000 / 12));
    expect(result.schedule).toHaveLength(5);
  });

  it('should have total accumulated equal to asset value', () => {
    const result = calculateDepreciation('straight', 100_000_000, 5);
    const lastRow = result.schedule[result.schedule.length - 1];
    expect(lastRow!.accumulated).toBe(100_000_000);
    expect(lastRow!.remaining).toBe(0);
  });

  it('should handle uneven division correctly', () => {
    // 100M / 3 = 33,333,333 (rounded), last year picks up remainder
    const result = calculateDepreciation('straight', 100_000_000, 3);
    const totalDep = result.schedule.reduce((sum, r) => sum + r.depreciation, 0);
    expect(totalDep).toBe(100_000_000);
  });
});

describe('calculateDepreciation - declining balance', () => {
  it('should depreciate more in the first year than the last', () => {
    const result = calculateDepreciation('declining', 100_000_000, 5);
    const firstYear = result.schedule[0]!.depreciation;
    const lastYear = result.schedule[result.schedule.length - 1]!.depreciation;
    expect(firstYear).toBeGreaterThan(lastYear);
  });

  it('should have total accumulated equal to asset value', () => {
    const result = calculateDepreciation('declining', 100_000_000, 5);
    const lastRow = result.schedule[result.schedule.length - 1];
    expect(lastRow!.accumulated).toBe(100_000_000);
    expect(lastRow!.remaining).toBe(0);
  });

  it('should produce correct number of years', () => {
    const result = calculateDepreciation('declining', 100_000_000, 5);
    expect(result.schedule).toHaveLength(5);
  });
});

describe('calculateDepreciation - units of production', () => {
  it('should calculate depreciation proportional to actual output', () => {
    // 100M asset, 10000 total units, 2000 actual units
    // depreciation = (100M / 10000) * 2000 = 20M
    const result = calculateDepreciation('units', 100_000_000, 1, 10_000, 2_000);
    expect(result.annualDepreciation).toBe(20_000_000);
  });

  it('should return 0 depreciation for 0 actual output', () => {
    const result = calculateDepreciation('units', 100_000_000, 1, 10_000, 0);
    expect(result.annualDepreciation).toBe(0);
  });

  it('should depreciate full value when actual equals total output', () => {
    const result = calculateDepreciation('units', 50_000_000, 1, 5_000, 5_000);
    expect(result.annualDepreciation).toBe(50_000_000);
    expect(result.schedule[0]!.remaining).toBe(0);
  });
});
