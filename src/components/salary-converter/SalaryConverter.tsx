'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Wallet, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { grossToNet, netToGross, type RegionKey } from './salaryLogic';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function SalaryConverter() {
  const t = useTranslations('SalaryConverter');
  const tc = useTranslations('Common');

  const [mode, setMode] = useState<'grossToNet' | 'netToGross'>('grossToNet');
  const [salary, setSalary] = useState('');
  const [region, setRegion] = useState<RegionKey>('region1');
  const [dependents, setDependents] = useState(0);

  const result = useMemo(() => {
    const num = parseFloat(salary.replace(/[,.]/g, '')) || 0;
    if (num <= 0) return null;
    return mode === 'grossToNet'
      ? grossToNet(num, region, dependents)
      : netToGross(num, region, dependents);
  }, [salary, region, dependents, mode]);

  const handleNumberInput = (value: string) => {
    const num = value.replace(/[^0-9]/g, '');
    setSalary(num ? parseInt(num).toLocaleString('vi-VN') : '');
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Input */}
      <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
            <Wallet className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button
            onClick={() => { setSalary(''); setDependents(0); }}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {tc('reset')}
          </button>
        </div>

        {/* Mode toggle */}
        <div className="mb-5 flex rounded-lg border border-secondary-200 p-1">
          <button
            onClick={() => setMode('grossToNet')}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              mode === 'grossToNet' ? 'bg-primary-600 text-white' : 'text-secondary-600 hover:bg-secondary-50'
            }`}
          >
            {t('mode_gross_to_net')}
          </button>
          <button
            onClick={() => setMode('netToGross')}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              mode === 'netToGross' ? 'bg-primary-600 text-white' : 'text-secondary-600 hover:bg-secondary-50'
            }`}
          >
            {t('mode_net_to_gross')}
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('salary_label')}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={salary}
              onChange={(e) => handleNumberInput(e.target.value)}
              placeholder="20,000,000"
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('region_label')}
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionKey)}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            >
              <option value="region1">{t('region_1')}</option>
              <option value="region2">{t('region_2')}</option>
              <option value="region3">{t('region_3')}</option>
              <option value="region4">{t('region_4')}</option>
            </select>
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
      </div>

      {/* Result */}
      <div className="space-y-6">
        {result ? (
          <>
            <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-secondary-900">{tc('result')}</h3>
              <div className="space-y-2.5">
                {[
                  { label: t('result_gross'), value: formatVND(result.gross), bold: true },
                  { label: t('result_bhxh'), value: `-${formatVND(result.employeeInsurance.bhxh)}` },
                  { label: t('result_bhyt'), value: `-${formatVND(result.employeeInsurance.bhyt)}` },
                  { label: t('result_bhtn'), value: `-${formatVND(result.employeeInsurance.bhtn)}` },
                  { label: t('result_total_insurance'), value: `-${formatVND(result.employeeInsurance.total)}`, bold: true },
                  { label: t('result_pre_tax'), value: formatVND(result.preTaxIncome) },
                  { label: t('result_taxable'), value: formatVND(result.taxableIncome) },
                  { label: t('result_tax'), value: `-${formatVND(result.pit)}`, highlight: true },
                  { label: t('result_net'), value: formatVND(result.net), bold: true },
                ].map(row => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                      row.highlight ? 'bg-accent-50' : row.bold ? 'bg-secondary-50' : ''
                    }`}
                  >
                    <span className="text-sm text-secondary-600">{row.label}</span>
                    <span className={`text-sm ${row.bold ? 'font-bold text-secondary-900' : 'font-medium'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Employer cost */}
            <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-secondary-900">{t('employer_cost_title')}</h3>
              <div className="space-y-2.5">
                {[
                  { label: t('employer_bhxh'), value: formatVND(result.employerInsurance.bhxh) },
                  { label: t('employer_bhyt'), value: formatVND(result.employerInsurance.bhyt) },
                  { label: t('employer_bhtn'), value: formatVND(result.employerInsurance.bhtn) },
                  { label: t('employer_total'), value: formatVND(result.totalEmployerCost), bold: true },
                ].map(row => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 ${row.bold ? 'bg-secondary-50' : ''}`}
                  >
                    <span className="text-sm text-secondary-600">{row.label}</span>
                    <span className={`text-sm ${row.bold ? 'font-bold text-secondary-900' : 'font-medium'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
            <div>
              <ArrowLeftRight className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
              <p className="text-secondary-400">Nhập mức lương để xem kết quả</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
