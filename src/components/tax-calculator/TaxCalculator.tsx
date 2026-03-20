'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Calculator, RotateCcw, Info } from 'lucide-react';
import { calculatePIT } from './taxLogic';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function TaxCalculator() {
  const t = useTranslations('TaxCalculator');
  const tc = useTranslations('Common');

  const [income, setIncome] = useState('');
  const [insurance, setInsurance] = useState('');
  const [dependents, setDependents] = useState(0);

  const result = useMemo(() => {
    const incomeNum = parseFloat(income.replace(/[,.]/g, '')) || 0;
    const insuranceNum = parseFloat(insurance.replace(/[,.]/g, '')) || 0;
    if (incomeNum <= 0) return null;
    return calculatePIT(incomeNum, insuranceNum, dependents);
  }, [income, insurance, dependents]);

  const handleReset = () => {
    setIncome('');
    setInsurance('');
    setDependents(0);
  };

  const handleNumberInput = (value: string, setter: (v: string) => void) => {
    const num = value.replace(/[^0-9]/g, '');
    setter(num ? parseInt(num).toLocaleString('vi-VN') : '');
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Input */}
      <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
            <Calculator className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {tc('reset')}
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('income_label')}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={income}
              onChange={(e) => handleNumberInput(e.target.value, setIncome)}
              placeholder={t('income_placeholder')}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('insurance_label')}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={insurance}
              onChange={(e) => handleNumberInput(e.target.value, setInsurance)}
              placeholder={t('insurance_placeholder')}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('dependents_label')}
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDependents(Math.max(0, dependents - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-300 text-lg font-medium hover:bg-secondary-50"
              >
                −
              </button>
              <span className="w-8 text-center text-lg font-semibold">{dependents}</span>
              <button
                onClick={() => setDependents(dependents + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-secondary-300 text-lg font-medium hover:bg-secondary-50"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="mt-6 rounded-lg bg-primary-50 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-primary-800">
            <Info className="h-4 w-4" />
            {t('note_title')}
          </div>
          <ul className="space-y-1 text-sm text-primary-700">
            <li>• {t('note_1')}</li>
            <li>• {t('note_2')}</li>
            <li>• {t('note_3')}</li>
          </ul>
        </div>
      </div>

      {/* Result */}
      <div className="space-y-6">
        {result ? (
          <>
            {/* Summary */}
            <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-secondary-900">{tc('result')}</h3>
              <div className="space-y-3">
                {[
                  { label: t('personal_deduction'), value: formatVND(result.personalDeduction) },
                  { label: t('dependent_deduction'), value: formatVND(result.dependentDeduction) },
                  { label: t('total_deduction'), value: formatVND(result.totalDeduction), bold: true },
                  { label: t('taxable_income'), value: formatVND(result.taxableIncome) },
                  { label: t('tax_amount'), value: formatVND(result.taxAmount), highlight: true },
                  { label: t('net_income'), value: formatVND(result.netIncome), bold: true },
                  { label: t('effective_rate'), value: `${result.effectiveRate.toFixed(2)}%` },
                ].map(row => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                      row.highlight ? 'bg-accent-50' : row.bold ? 'bg-secondary-50' : ''
                    }`}
                  >
                    <span className="text-sm text-secondary-600">{row.label}</span>
                    <span className={`text-sm ${row.bold || row.highlight ? 'font-bold text-secondary-900' : 'font-medium text-secondary-800'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tax brackets */}
            {result.taxableIncome > 0 && (
              <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-secondary-900">
                  {t('tax_bracket_title')}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-secondary-200">
                        <th className="pb-2 text-left font-medium text-secondary-500">{t('bracket')}</th>
                        <th className="pb-2 text-right font-medium text-secondary-500">{t('bracket_income')}</th>
                        <th className="pb-2 text-right font-medium text-secondary-500">{t('bracket_rate')}</th>
                        <th className="pb-2 text-right font-medium text-secondary-500">{t('bracket_tax')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.brackets
                        .filter(b => b.taxableInBracket > 0)
                        .map(b => (
                          <tr key={b.bracket} className="border-b border-secondary-100">
                            <td className="py-2 font-medium">{b.bracket}</td>
                            <td className="py-2 text-right">{formatVND(b.taxableInBracket)}</td>
                            <td className="py-2 text-right">{(b.rate * 100).toFixed(0)}%</td>
                            <td className="py-2 text-right font-medium text-primary-700">{formatVND(b.taxAmount)}</td>
                          </tr>
                        ))}
                    </tbody>
                    <tfoot>
                      <tr className="font-bold">
                        <td className="pt-3" colSpan={3}>{t('tax_amount')}</td>
                        <td className="pt-3 text-right text-primary-700">{formatVND(result.taxAmount)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
            <div>
              <Calculator className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
              <p className="text-secondary-400">Nhập thu nhập để xem kết quả tính thuế</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
