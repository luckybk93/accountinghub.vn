import { describe, it, expect } from 'vitest';
import {
  calculateVatDeduction,
  calculateVatDirect,
} from '@/components/vat-calculator/vatLogic';

describe('calculateVatDeduction', () => {
  it('should calculate payable as output - input when output > input', () => {
    const result = calculateVatDeduction(10_000_000, 7_000_000);
    expect(result.vatPayable).toBe(3_000_000);
    expect(result.method).toBe('deduction');
    expect(result.outputVat).toBe(10_000_000);
    expect(result.inputVat).toBe(7_000_000);
  });

  it('should return payable 0 when input exceeds output (not negative)', () => {
    const result = calculateVatDeduction(5_000_000, 8_000_000);
    expect(result.vatPayable).toBe(0);
  });

  it('should return 0 when both are 0', () => {
    const result = calculateVatDeduction(0, 0);
    expect(result.vatPayable).toBe(0);
  });

  it('should return 0 when output equals input', () => {
    const result = calculateVatDeduction(10_000_000, 10_000_000);
    expect(result.vatPayable).toBe(0);
  });
});

describe('calculateVatDirect', () => {
  it('should calculate VAT at 10% on 100M revenue', () => {
    const result = calculateVatDirect(100_000_000, 0.10);
    expect(result.vatAmount).toBe(10_000_000);
    expect(result.priceAfterVat).toBe(110_000_000);
    expect(result.priceBeforeVat).toBe(100_000_000);
    expect(result.method).toBe('direct');
  });

  it('should return VAT 0 for rate 0%', () => {
    const result = calculateVatDirect(100_000_000, 0);
    expect(result.vatAmount).toBe(0);
    expect(result.priceAfterVat).toBe(100_000_000);
  });

  it('should calculate VAT at 5%', () => {
    const result = calculateVatDirect(50_000_000, 0.05);
    expect(result.vatAmount).toBe(2_500_000);
    expect(result.priceAfterVat).toBe(52_500_000);
  });

  it('should calculate VAT at 8%', () => {
    const result = calculateVatDirect(200_000_000, 0.08);
    expect(result.vatAmount).toBe(16_000_000);
    expect(result.priceAfterVat).toBe(216_000_000);
  });
});
