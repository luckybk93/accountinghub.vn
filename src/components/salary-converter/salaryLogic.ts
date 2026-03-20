import {
  EMPLOYEE_RATES,
  EMPLOYER_RATES,
  MINIMUM_WAGES,
  BHXH_CEILING,
  getBHTNCeiling,
} from '@/data/insurance-rates';
import { calculatePIT } from '@/components/tax-calculator/taxLogic';

export type RegionKey = keyof typeof MINIMUM_WAGES;

export interface InsuranceBreakdown {
  bhxh: number;
  bhyt: number;
  bhtn: number;
  total: number;
}

export interface SalaryResult {
  gross: number;
  employeeInsurance: InsuranceBreakdown;
  preTaxIncome: number;
  familyDeduction: number;
  taxableIncome: number;
  pit: number;
  net: number;
  employerInsurance: InsuranceBreakdown;
  totalEmployerCost: number;
}

function calcEmployeeInsurance(gross: number, region: RegionKey): InsuranceBreakdown {
  const bhxhBase = Math.min(gross, BHXH_CEILING);
  const bhtnCeiling = getBHTNCeiling(region);
  const bhtnBase = Math.min(gross, bhtnCeiling);

  const bhxh = Math.round(bhxhBase * EMPLOYEE_RATES.bhxh);
  const bhyt = Math.round(bhxhBase * EMPLOYEE_RATES.bhyt);
  const bhtn = Math.round(bhtnBase * EMPLOYEE_RATES.bhtn);

  return { bhxh, bhyt, bhtn, total: bhxh + bhyt + bhtn };
}

function calcEmployerInsurance(gross: number, region: RegionKey): InsuranceBreakdown {
  const bhxhBase = Math.min(gross, BHXH_CEILING);
  const bhtnCeiling = getBHTNCeiling(region);
  const bhtnBase = Math.min(gross, bhtnCeiling);

  const bhxh = Math.round(bhxhBase * EMPLOYER_RATES.bhxh);
  const bhyt = Math.round(bhxhBase * EMPLOYER_RATES.bhyt);
  const bhtn = Math.round(bhtnBase * EMPLOYER_RATES.bhtn);

  return { bhxh, bhyt, bhtn, total: bhxh + bhyt + bhtn };
}

export function grossToNet(
  gross: number,
  region: RegionKey,
  dependents: number,
): SalaryResult {
  const employeeInsurance = calcEmployeeInsurance(gross, region);
  const taxResult = calculatePIT(gross, employeeInsurance.total, dependents);
  const employerInsurance = calcEmployerInsurance(gross, region);

  return {
    gross,
    employeeInsurance,
    preTaxIncome: gross - employeeInsurance.total,
    familyDeduction: taxResult.totalDeduction,
    taxableIncome: taxResult.taxableIncome,
    pit: taxResult.taxAmount,
    net: taxResult.netIncome,
    employerInsurance,
    totalEmployerCost: gross + employerInsurance.total,
  };
}

export function netToGross(
  targetNet: number,
  region: RegionKey,
  dependents: number,
): SalaryResult {
  // Binary search for Gross that yields the target Net
  let low = targetNet;
  let high = targetNet * 2;

  for (let i = 0; i < 100; i++) {
    const mid = Math.round((low + high) / 2);
    const result = grossToNet(mid, region, dependents);

    if (Math.abs(result.net - targetNet) < 1000) {
      return result;
    }

    if (result.net < targetNet) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return grossToNet(Math.round((low + high) / 2), region, dependents);
}
