import { describe, it, expect } from 'vitest';
import { calculateInsurance } from '@/components/insurance-calculator/insuranceLogic';

describe('calculateInsurance', () => {
  it('should calculate employee total as 10.5% of salary for 15M', () => {
    const result = calculateInsurance(15_000_000);

    // Employee: 15M * 8% = 1,200,000 (bhxh) + 15M * 1.5% = 225,000 (bhyt) + 15M * 1% = 150,000 (bhtn)
    expect(result.employee.bhxh).toBe(1_200_000);
    expect(result.employee.bhyt).toBe(225_000);
    expect(result.employee.bhtn).toBe(150_000);
    expect(result.employee.total).toBe(1_575_000);
  });

  it('should calculate employer total as 21.5% of salary for 15M', () => {
    const result = calculateInsurance(15_000_000);

    // Employer: 15M * 17.5% = 2,625,000 + 15M * 3% = 450,000 + 15M * 1% = 150,000
    expect(result.employer.bhxh).toBe(2_625_000);
    expect(result.employer.bhyt).toBe(450_000);
    expect(result.employer.bhtn).toBe(150_000);
    expect(result.employer.total).toBe(3_225_000);
  });

  it('should cap at BHXH ceiling (46.8M) for salary above ceiling', () => {
    const result = calculateInsurance(60_000_000);
    const ceiling = 46_800_000;

    // Should use ceiling, not actual salary
    expect(result.salary).toBe(ceiling);
    expect(result.employee.bhxh).toBe(Math.round(ceiling * 0.08));
    expect(result.employer.bhxh).toBe(Math.round(ceiling * 0.175));
  });

  it('should return all zeros for salary 0', () => {
    const result = calculateInsurance(0);

    expect(result.employee.bhxh).toBe(0);
    expect(result.employee.bhyt).toBe(0);
    expect(result.employee.bhtn).toBe(0);
    expect(result.employee.total).toBe(0);

    expect(result.employer.bhxh).toBe(0);
    expect(result.employer.bhyt).toBe(0);
    expect(result.employer.bhtn).toBe(0);
    expect(result.employer.total).toBe(0);

    expect(result.total.total).toBe(0);
  });

  it('should include allowance in the base calculation', () => {
    const result = calculateInsurance(10_000_000, 2_000_000);
    // base = min(10M + 2M, 46.8M) = 12M
    expect(result.salary).toBe(12_000_000);
    expect(result.employee.bhxh).toBe(Math.round(12_000_000 * 0.08));
  });
});
