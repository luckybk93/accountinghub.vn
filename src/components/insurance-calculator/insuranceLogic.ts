import {
  EMPLOYEE_RATES,
  EMPLOYER_RATES,
  BHXH_CEILING,
} from '@/data/insurance-rates';

export interface InsuranceResult {
  salary: number;
  employee: {
    bhxh: number;
    bhyt: number;
    bhtn: number;
    total: number;
  };
  employer: {
    bhxh: number;
    bhyt: number;
    bhtn: number;
    total: number;
  };
  total: {
    bhxh: number;
    bhyt: number;
    bhtn: number;
    total: number;
  };
}

export function calculateInsurance(
  salary: number,
  allowance: number = 0,
): InsuranceResult {
  const base = Math.min(salary + allowance, BHXH_CEILING);

  const employee = {
    bhxh: Math.round(base * EMPLOYEE_RATES.bhxh),
    bhyt: Math.round(base * EMPLOYEE_RATES.bhyt),
    bhtn: Math.round(base * EMPLOYEE_RATES.bhtn),
    total: 0,
  };
  employee.total = employee.bhxh + employee.bhyt + employee.bhtn;

  const employer = {
    bhxh: Math.round(base * EMPLOYER_RATES.bhxh),
    bhyt: Math.round(base * EMPLOYER_RATES.bhyt),
    bhtn: Math.round(base * EMPLOYER_RATES.bhtn),
    total: 0,
  };
  employer.total = employer.bhxh + employer.bhyt + employer.bhtn;

  return {
    salary: base,
    employee,
    employer,
    total: {
      bhxh: employee.bhxh + employer.bhxh,
      bhyt: employee.bhyt + employer.bhyt,
      bhtn: employee.bhtn + employer.bhtn,
      total: employee.total + employer.total,
    },
  };
}
