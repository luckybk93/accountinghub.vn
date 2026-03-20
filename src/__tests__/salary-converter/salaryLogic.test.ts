import { describe, it, expect } from 'vitest';
import { grossToNet, netToGross } from '@/components/salary-converter/salaryLogic';

describe('grossToNet', () => {
  it('should calculate net for 20M salary, region1, 0 dependents', () => {
    const result = grossToNet(20_000_000, 'region1', 0);

    // Employee insurance: 20M * 10.5% = 2,100,000
    expect(result.employeeInsurance.total).toBe(2_100_000);

    // PIT on (20M - 2.1M - 11M) = 6.9M
    // bracket 1: 5M * 5% = 250K, bracket 2: 1.9M * 10% = 190K => 440K
    expect(result.pit).toBe(440_000);

    // Net = 20M - 2.1M - 440K = 17,460,000
    expect(result.net).toBe(17_460_000);
  });

  it('should satisfy: net + insurance + pit approximately equals gross', () => {
    const result = grossToNet(30_000_000, 'region1', 1);
    const reconstructed = result.net + result.employeeInsurance.total + result.pit;
    expect(reconstructed).toBe(result.gross);
  });

  it('should return employer cost greater than gross', () => {
    const result = grossToNet(25_000_000, 'region2', 0);
    expect(result.totalEmployerCost).toBeGreaterThan(result.gross);
  });
});

describe('netToGross round-trip', () => {
  it('should return approximately the same net after round-trip conversion', () => {
    const targetNet = 15_000_000;
    const grossResult = netToGross(targetNet, 'region1', 0);
    const roundTrip = grossToNet(grossResult.gross, 'region1', 0);

    // netToGross uses binary search with < 1000 tolerance
    expect(Math.abs(roundTrip.net - targetNet)).toBeLessThan(1000);
  });

  it('should round-trip with dependents', () => {
    const targetNet = 25_000_000;
    const grossResult = netToGross(targetNet, 'region1', 2);
    const roundTrip = grossToNet(grossResult.gross, 'region1', 2);

    expect(Math.abs(roundTrip.net - targetNet)).toBeLessThan(1000);
  });
});
