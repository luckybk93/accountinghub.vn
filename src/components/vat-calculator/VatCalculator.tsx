'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Percent, RotateCcw } from 'lucide-react';
import { calculateVatDeduction, calculateVatDirect, type VatMethod, type VatRate } from './vatLogic';

function formatVND(n: number): string {
  return n.toLocaleString('vi-VN') + ' ₫';
}

export function VatCalculator() {
  const t = useTranslations('VatCalculator');
  const tc = useTranslations('Common');

  const [method, setMethod] = useState<VatMethod>('deduction');
  const [outputVat, setOutputVat] = useState('');
  const [inputVat, setInputVat] = useState('');
  const [revenue, setRevenue] = useState('');
  const [rate, setRate] = useState<VatRate>(0.10);

  const result = useMemo(() => {
    if (method === 'deduction') {
      const out = parseFloat(outputVat.replace(/[,.]/g, '')) || 0;
      const inp = parseFloat(inputVat.replace(/[,.]/g, '')) || 0;
      if (out <= 0 && inp <= 0) return null;
      return calculateVatDeduction(out, inp);
    } else {
      const rev = parseFloat(revenue.replace(/[,.]/g, '')) || 0;
      if (rev <= 0) return null;
      return calculateVatDirect(rev, rate);
    }
  }, [method, outputVat, inputVat, revenue, rate]);

  const handleNumberInput = (value: string, setter: (v: string) => void) => {
    const num = value.replace(/[^0-9]/g, '');
    setter(num ? parseInt(num).toLocaleString('vi-VN') : '');
  };

  const handleReset = () => {
    setOutputVat(''); setInputVat(''); setRevenue(''); setRate(0.10);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Input */}
      <div className="rounded-xl border border-secondary-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
            <Percent className="h-5 w-5 text-primary-600" />
            {t('page_title')}
          </h2>
          <button onClick={handleReset} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-secondary-500 hover:bg-secondary-50">
            <RotateCcw className="h-3.5 w-3.5" />{tc('reset')}
          </button>
        </div>

        {/* Method toggle */}
        <div className="mb-5 flex rounded-lg border border-secondary-200 p-1">
          <button
            onClick={() => setMethod('deduction')}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              method === 'deduction' ? 'bg-primary-600 text-white' : 'text-secondary-600 hover:bg-secondary-50'
            }`}
          >
            {t('method_deduction')}
          </button>
          <button
            onClick={() => setMethod('direct')}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              method === 'direct' ? 'bg-primary-600 text-white' : 'text-secondary-600 hover:bg-secondary-50'
            }`}
          >
            {t('method_direct')}
          </button>
        </div>

        <div className="space-y-5">
          {method === 'deduction' ? (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('output_vat_label')}</label>
                <input type="text" inputMode="numeric" value={outputVat}
                  onChange={(e) => handleNumberInput(e.target.value, setOutputVat)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('input_vat_label')}</label>
                <input type="text" inputMode="numeric" value={inputVat}
                  onChange={(e) => handleNumberInput(e.target.value, setInputVat)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('revenue_label')}</label>
                <input type="text" inputMode="numeric" value={revenue}
                  onChange={(e) => handleNumberInput(e.target.value, setRevenue)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-secondary-700">{t('rate_label')}</label>
                <select value={rate} onChange={(e) => setRate(parseFloat(e.target.value) as VatRate)}
                  className="w-full rounded-lg border border-secondary-300 px-4 py-2.5 text-secondary-900">
                  <option value={0}>{t('rate_0')}</option>
                  <option value={0.05}>{t('rate_5')}</option>
                  <option value={0.08}>{t('rate_8')}</option>
                  <option value={0.10}>{t('rate_10')}</option>
                </select>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="rounded-xl border border-primary-200 bg-gradient-to-br from-primary-50 to-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-secondary-900">{tc('result')}</h3>
          <div className="space-y-3">
            {result.method === 'deduction' ? (
              <>
                <div className="flex justify-between rounded-lg px-3 py-2 text-sm">
                  <span className="text-secondary-600">{t('output_vat_label')}</span>
                  <span className="font-medium">{formatVND(result.outputVat)}</span>
                </div>
                <div className="flex justify-between rounded-lg px-3 py-2 text-sm">
                  <span className="text-secondary-600">{t('input_vat_label')}</span>
                  <span className="font-medium">-{formatVND(result.inputVat)}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-accent-50 px-3 py-3 text-sm font-bold">
                  <span>{t('vat_payable')}</span>
                  <span className="text-lg">{formatVND(result.vatPayable)}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between rounded-lg px-3 py-2 text-sm">
                  <span className="text-secondary-600">{t('price_before_vat')}</span>
                  <span className="font-medium">{formatVND(result.priceBeforeVat)}</span>
                </div>
                <div className="flex justify-between rounded-lg px-3 py-2 text-sm">
                  <span className="text-secondary-600">{t('vat_amount')} ({(result.rate * 100).toFixed(0)}%)</span>
                  <span className="font-medium">{formatVND(result.vatAmount)}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-accent-50 px-3 py-3 text-sm font-bold">
                  <span>{t('price_after_vat')}</span>
                  <span className="text-lg">{formatVND(result.priceAfterVat)}</span>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-secondary-200 p-12 text-center">
          <div>
            <Percent className="mx-auto mb-3 h-12 w-12 text-secondary-300" />
            <p className="text-secondary-400">Nhập thông tin để tính thuế GTGT</p>
          </div>
        </div>
      )}
    </div>
  );
}
