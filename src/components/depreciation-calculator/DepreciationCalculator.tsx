'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { TrendingDown, RotateCcw } from 'lucide-react';
import { calculateDepreciation, type DepreciationMethod } from './depreciationLogic';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function DepreciationCalculator() {
  const t = useTranslations('DepreciationCalculator');
  const tc = useTranslations('Common');

  const [assetValue, setAssetValue] = useState('');
  const [usefulLife, setUsefulLife] = useState('5');
  const [method, setMethod] = useState<DepreciationMethod>('straight');
  const [totalOutput, setTotalOutput] = useState('');
  const [actualOutput, setActualOutput] = useState('');

  const result = useMemo(() => {
    const value = parseFloat(assetValue.replace(/[,.]/g, '')) || 0;
    const life = parseInt(usefulLife) || 0;
    if (value <= 0 || life <= 0) return null;

    if (method === 'units') {
      const total = parseFloat(totalOutput.replace(/[,.]/g, '')) || 0;
      const actual = parseFloat(actualOutput.replace(/[,.]/g, '')) || 0;
      if (total <= 0) return null;
      return calculateDepreciation(method, value, life, total, actual);
    }
    return calculateDepreciation(method, value, life);
  }, [assetValue, usefulLife, method, totalOutput, actualOutput]);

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
            <TrendingDown className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button
            onClick={() => { setAssetValue(''); setUsefulLife('5'); setTotalOutput(''); setActualOutput(''); }}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {tc('reset')}
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('asset_value_label')}</label>
            <input
              type="text"
              inputMode="numeric"
              value={assetValue}
              onChange={(e) => handleNumberInput(e.target.value, setAssetValue)}
              placeholder="100,000,000"
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('useful_life_label')}</label>
            <input
              type="number"
              min="1"
              max="50"
              value={usefulLife}
              onChange={(e) => setUsefulLife(e.target.value)}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('method_label')}</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as DepreciationMethod)}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            >
              <option value="straight">{t('method_straight')}</option>
              <option value="declining">{t('method_declining')}</option>
              <option value="units">{t('method_units')}</option>
            </select>
          </div>

          {method === 'units' && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('total_output_label')}</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={totalOutput}
                  onChange={(e) => handleNumberInput(e.target.value, setTotalOutput)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('actual_output_label')}</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={actualOutput}
                  onChange={(e) => handleNumberInput(e.target.value, setActualOutput)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-sm">
            <div className="mb-4 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-primary-100 p-4 text-center">
                <div className="text-xs text-primary-600">{t('annual_depreciation')}</div>
                <div className="mt-1 text-lg font-bold text-primary-800">{formatVND(result.annualDepreciation)}</div>
              </div>
              <div className="rounded-lg bg-accent-50 p-4 text-center">
                <div className="text-xs text-accent-700">{t('monthly_depreciation')}</div>
                <div className="mt-1 text-lg font-bold text-accent-800">{formatVND(result.monthlyDepreciation)}</div>
              </div>
            </div>
          </div>

          {result.schedule.length > 1 && (
            <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-secondary-900">{t('schedule_title')}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-secondary-200">
                      <th className="pb-2 text-left font-medium text-secondary-500">{t('year')}</th>
                      <th className="pb-2 text-right font-medium text-secondary-500">{t('depreciation_amount')}</th>
                      <th className="pb-2 text-right font-medium text-secondary-500">{t('accumulated')}</th>
                      <th className="pb-2 text-right font-medium text-secondary-500">{t('remaining')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.schedule.map(row => (
                      <tr key={row.year} className="border-b border-secondary-100">
                        <td className="py-2 font-medium">{row.year}</td>
                        <td className="py-2 text-right">{formatVND(row.depreciation)}</td>
                        <td className="py-2 text-right">{formatVND(row.accumulated)}</td>
                        <td className="py-2 text-right text-secondary-500">{formatVND(row.remaining)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
          <div>
            <TrendingDown className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
            <p className="text-secondary-400">Nhập thông tin tài sản để tính khấu hao</p>
          </div>
        </div>
      )}
    </div>
  );
}
