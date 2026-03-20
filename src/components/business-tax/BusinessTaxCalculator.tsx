'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Building2, RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';
import { calculateBusinessTax } from './businessTaxLogic';
import type { BusinessIndustry } from '@/data/business-tax-rates';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function BusinessTaxCalculator() {
  const t = useTranslations('BusinessTaxCalculator');
  const tc = useTranslations('Common');

  const [revenue, setRevenue] = useState('');
  const [industry, setIndustry] = useState<BusinessIndustry>('distribution');

  const result = useMemo(() => {
    const num = parseFloat(revenue.replace(/[,.]/g, '')) || 0;
    if (num <= 0) return null;
    return calculateBusinessTax(num, industry);
  }, [revenue, industry]);

  const handleNumberInput = (value: string) => {
    const num = value.replace(/[^0-9]/g, '');
    setRevenue(num ? parseInt(num).toLocaleString('vi-VN') : '');
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Input */}
      <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
            <Building2 className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button
            onClick={() => setRevenue('')}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {tc('reset')}
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('revenue_label')}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={revenue}
              onChange={(e) => handleNumberInput(e.target.value)}
              placeholder="50,000,000"
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-secondary-700">
              {t('industry_label')}
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value as BusinessIndustry)}
              className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900"
            >
              <option value="distribution">{t('industry_distribution')}</option>
              <option value="service">{t('industry_service')}</option>
              <option value="production">{t('industry_production')}</option>
              <option value="other">{t('industry_other')}</option>
            </select>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
          <p className="mb-1 font-medium">
            <AlertCircle className="mr-1 inline h-4 w-4" />
            {t('threshold_note')}
          </p>
          <p className="text-xs text-blue-600">{t('tt152_note')}</p>
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="space-y-6">
          {result.isExempt && (
            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <p className="font-semibold text-green-800">Miễn thuế</p>
                <p className="text-sm text-green-600">Doanh thu hàng năm ≤ 100 triệu VNĐ</p>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-secondary-900">{tc('result')}</h3>
            <div className="space-y-3">
              {[
                { label: t('rate_vat'), value: `${(result.vatRate * 100).toFixed(1)}%` },
                { label: t('result_vat'), value: formatVND(result.vatAmount) },
                { label: t('rate_pit'), value: `${(result.pitRate * 100).toFixed(1)}%` },
                { label: t('result_pit'), value: formatVND(result.pitAmount) },
                { label: t('result_total'), value: formatVND(result.totalTax), bold: true },
              ].map(row => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 ${row.bold ? 'bg-accent-50' : ''}`}
                >
                  <span className="text-sm text-secondary-600">{row.label}</span>
                  <span className={`text-sm ${row.bold ? 'font-bold text-secondary-900' : 'font-medium'}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
          <div>
            <Building2 className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
            <p className="text-secondary-400">Nhập doanh thu để tính thuế hộ kinh doanh</p>
          </div>
        </div>
      )}
    </div>
  );
}
