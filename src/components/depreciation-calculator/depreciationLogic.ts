export type DepreciationMethod = 'straight' | 'declining' | 'units';

export interface DepreciationRow {
  year: number;
  depreciation: number;
  accumulated: number;
  remaining: number;
}

export interface DepreciationResult {
  annualDepreciation: number;
  monthlyDepreciation: number;
  schedule: DepreciationRow[];
}

/** Phương pháp đường thẳng */
function straightLine(assetValue: number, usefulLife: number): DepreciationResult {
  const annual = Math.round(assetValue / usefulLife);
  const monthly = Math.round(annual / 12);
  const schedule: DepreciationRow[] = [];

  let accumulated = 0;
  for (let y = 1; y <= usefulLife; y++) {
    const dep = y === usefulLife ? assetValue - accumulated : annual;
    accumulated += dep;
    schedule.push({
      year: y,
      depreciation: dep,
      accumulated,
      remaining: assetValue - accumulated,
    });
  }

  return { annualDepreciation: annual, monthlyDepreciation: monthly, schedule };
}

/** Phương pháp số dư giảm dần có điều chỉnh */
function decliningBalance(assetValue: number, usefulLife: number): DepreciationResult {
  const straightRate = 1 / usefulLife;
  // Hệ số điều chỉnh theo TT45/2013
  let coefficient: number;
  if (usefulLife <= 4) coefficient = 1.5;
  else if (usefulLife <= 6) coefficient = 2.0;
  else coefficient = 2.5;

  const acceleratedRate = straightRate * coefficient;
  const schedule: DepreciationRow[] = [];

  let remaining = assetValue;
  let accumulated = 0;
  const straightAnnual = Math.round(assetValue / usefulLife);

  for (let y = 1; y <= usefulLife; y++) {
    let dep = Math.round(remaining * acceleratedRate);

    // Khi khấu hao giảm dần < khấu hao đường thẳng của giá trị còn lại
    // → chuyển sang khấu hao đều cho các năm còn lại
    const remainingYears = usefulLife - y + 1;
    const straightOfRemaining = Math.round(remaining / remainingYears);

    if (dep < straightOfRemaining) {
      // Chia đều giá trị còn lại
      for (let ry = y; ry <= usefulLife; ry++) {
        const evenDep = ry === usefulLife ? remaining : straightOfRemaining;
        accumulated += evenDep;
        remaining -= evenDep;
        schedule.push({
          year: ry,
          depreciation: evenDep,
          accumulated,
          remaining: Math.max(0, remaining),
        });
      }
      break;
    }

    if (y === usefulLife) dep = remaining;
    accumulated += dep;
    remaining -= dep;
    schedule.push({
      year: y,
      depreciation: dep,
      accumulated,
      remaining: Math.max(0, remaining),
    });
  }

  return {
    annualDepreciation: schedule[0]?.depreciation || 0,
    monthlyDepreciation: Math.round((schedule[0]?.depreciation || 0) / 12),
    schedule,
  };
}

/** Phương pháp theo sản lượng */
function unitsOfProduction(
  assetValue: number,
  totalOutput: number,
  actualOutput: number,
): DepreciationResult {
  const ratePerUnit = assetValue / totalOutput;
  const depreciation = Math.round(ratePerUnit * actualOutput);

  return {
    annualDepreciation: depreciation,
    monthlyDepreciation: Math.round(depreciation / 12),
    schedule: [
      {
        year: 1,
        depreciation,
        accumulated: depreciation,
        remaining: assetValue - depreciation,
      },
    ],
  };
}

export function calculateDepreciation(
  method: DepreciationMethod,
  assetValue: number,
  usefulLife: number,
  totalOutput?: number,
  actualOutput?: number,
): DepreciationResult {
  switch (method) {
    case 'straight':
      return straightLine(assetValue, usefulLife);
    case 'declining':
      return decliningBalance(assetValue, usefulLife);
    case 'units':
      return unitsOfProduction(assetValue, totalOutput || 1, actualOutput || 0);
    default:
      return straightLine(assetValue, usefulLife);
  }
}
