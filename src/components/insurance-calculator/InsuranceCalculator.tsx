'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Shield, RotateCcw } from 'lucide-react';
import { calculateInsurance } from './insuranceLogic';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function InsuranceCalculator() {
  const t = useTranslations('InsuranceCalculator');
  const tc = useTranslations('Common');

  const [salary, setSalary] = useState('');
  const [allowance, setAllowance] = useState('');

  const result = useMemo(() => {
    const salaryNum = parseFloat(salary.replace(/[,.]/g, '')) || 0;
    const allowanceNum = parseFloat(allowance.replace(/[,.]/g, '')) || 0;
    if (salaryNum <= 0) return null;
    return calculateInsurance(salaryNum, allowanceNum);
  }, [salary, allowance]);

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
            <Shield className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button
            onClick={() => { setSalary(''); setAllowance(''); }}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {tc('reset')}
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
              onChange={(e) => handleNumberInput(e.target.value, setSalary)}
              placeholder="15,000,000"
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('allowance_label')}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={allowance}
              onChange={(e) => handleNumberInput(e.target.value, setAllowance)}
              placeholder="0"
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="space-y-4">
          {/* Employee */}
          <div className="rounded-xl border border-secondary-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 font-semibold text-secondary-900">{t('employee_title')}</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhxh')} (8%)</span><span className="font-medium">{formatVND(result.employee.bhxh)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhyt')} (1.5%)</span><span className="font-medium">{formatVND(result.employee.bhyt)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhtn')} (1%)</span><span className="font-medium">{formatVND(result.employee.bhtn)}</span></div>
              <div className="flex justify-between rounded-lg bg-primary-50 px-3 py-2 text-sm font-bold"><span>{t('total')}</span><span className="text-primary-700">{formatVND(result.employee.total)}</span></div>
            </div>
          </div>

          {/* Employer */}
          <div className="rounded-xl border border-secondary-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 font-semibold text-secondary-900">{t('employer_title')}</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhxh')} (17.5%)</span><span className="font-medium">{formatVND(result.employer.bhxh)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhyt')} (3%)</span><span className="font-medium">{formatVND(result.employer.bhyt)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-secondary-500">{t('bhtn')} (1%)</span><span className="font-medium">{formatVND(result.employer.bhtn)}</span></div>
              <div className="flex justify-between rounded-lg bg-accent-50 px-3 py-2 text-sm font-bold"><span>{t('total')}</span><span>{formatVND(result.employer.total)}</span></div>
            </div>
          </div>

          {/* Total */}
          <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-5 shadow-sm">
            <h3 className="mb-3 font-semibold text-secondary-900">{t('total_title')}</h3>
            <div className="flex justify-between rounded-lg bg-primary-100 px-3 py-2 text-sm font-bold">
              <span>{t('total')}</span>
              <span className="text-primary-800">{formatVND(result.total.total)}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
          <div>
            <Shield className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
            <p className="text-secondary-400">Nhập mức lương đóng BHXH để xem kết quả</p>
          </div>
        </div>
      )}
    </div>
  );
}
