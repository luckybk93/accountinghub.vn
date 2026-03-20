import { TAX_BRACKETS, PERSONAL_DEDUCTION, DEPENDENT_DEDUCTION } from '@/data/tax-rates';

export interface TaxBracketResult {
  bracket: number;
  from: number;
  to: number;
  rate: number;
  taxableInBracket: number;
  taxAmount: number;
}

export interface TaxCalculationResult {
  grossIncome: number;
  insurance: number;
  personalDeduction: number;
  dependentDeduction: number;
  totalDeduction: number;
  taxableIncome: number;
  taxAmount: number;
  netIncome: number;
  effectiveRate: number;
  brackets: TaxBracketResult[];
}

export function calculatePIT(
  grossIncome: number,
  insurance: number,
  dependents: number,
): TaxCalculationResult {
  const personalDeduction = PERSONAL_DEDUCTION;
  const dependentDeduction = dependents * DEPENDENT_DEDUCTION;
  const totalDeduction = personalDeduction + dependentDeduction + insurance;

  const taxableIncome = Math.max(0, grossIncome - totalDeduction);

  let remainingIncome = taxableIncome;
  let totalTax = 0;
  const brackets: TaxBracketResult[] = [];

  for (let i = 0; i < TAX_BRACKETS.length; i++) {
    const { from, to, rate } = TAX_BRACKETS[i];
    const bracketWidth = to === Infinity ? Infinity : to - from;
    const taxableInBracket = Math.min(remainingIncome, bracketWidth);

    if (taxableInBracket <= 0) {
      brackets.push({
        bracket: i + 1,
        from,
        to,
        rate,
        taxableInBracket: 0,
        taxAmount: 0,
      });
      continue;
    }

    const taxAmount = taxableInBracket * rate;
    totalTax += taxAmount;
    remainingIncome -= taxableInBracket;

    brackets.push({
      bracket: i + 1,
      from,
      to,
      rate,
      taxableInBracket,
      taxAmount,
    });
  }

  const netIncome = grossIncome - insurance - totalTax;
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

  return {
    grossIncome,
    insurance,
    personalDeduction,
    dependentDeduction,
    totalDeduction,
    taxableIncome,
    taxAmount: totalTax,
    netIncome,
    effectiveRate,
    brackets,
  };
}
