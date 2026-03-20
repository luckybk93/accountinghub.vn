import { describe, it, expect } from 'vitest';
import { calculateBusinessTax } from '@/components/business-tax/businessTaxLogic';

describe('calculateBusinessTax', () => {
  it('should calculate for distribution at 50M/month', () => {
    // distribution: VAT 1%, PIT 0.5%
    const result = calculateBusinessTax(50_000_000, 'distribution');
    expect(result.isExempt).toBe(false);
    expect(result.vatAmount).toBe(500_000);
    expect(result.pitAmount).toBe(250_000);
    expect(result.totalTax).toBe(750_000);
    expect(result.yearlyRevenue).toBe(600_000_000);
  });

  it('should exempt revenue below threshold (100M/year = ~8.33M/month)', () => {
    // 7M/month < 8,333,333/month threshold
    const result = calculateBusinessTax(7_000_000, 'distribution');
    expect(result.isExempt).toBe(true);
    expect(result.vatAmount).toBe(0);
    expect(result.pitAmount).toBe(0);
    expect(result.totalTax).toBe(0);
  });

  it('should calculate for service at 100M/month', () => {
    // service: VAT 5%, PIT 2%
    const result = calculateBusinessTax(100_000_000, 'service');
    expect(result.isExempt).toBe(false);
    expect(result.vatAmount).toBe(5_000_000);
    expect(result.pitAmount).toBe(2_000_000);
    expect(result.totalTax).toBe(7_000_000);
  });

  it('should calculate for production industry', () => {
    // production: VAT 3%, PIT 1.5%
    const result = calculateBusinessTax(20_000_000, 'production');
    expect(result.vatAmount).toBe(600_000);
    expect(result.pitAmount).toBe(300_000);
  });

  it('should return exempt with rates for threshold-boundary revenue', () => {
    // Exactly at threshold: 100M/12 = 8,333,333.33...
    // 8,333,333 <= 8,333,333.33 => exempt
    const result = calculateBusinessTax(8_333_333, 'service');
    expect(result.isExempt).toBe(true);
    expect(result.totalTax).toBe(0);
  });
});
