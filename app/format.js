// Number formatting for StatNusa. All figures are shown with the same
// separators everywhere, so a number on a chart and in a table always match.

export function fmtNum(n, decimals = 0) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtPct(n, decimals = 1) {
  return `${fmtNum(n, decimals)}%`;
}

export function fmtUsd(n) {
  return `$${fmtNum(n)}`;
}

export function fmtRpT(n) {
  return `Rp ${fmtNum(n)} trillion`;
}

export function fmtPopM(n) {
  return `${fmtNum(n, 1)} million`;
}

// Change between two values, as a signed point change and a percent change.
export function changeText(from, to, decimals = 1) {
  const diff = to - from;
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '';
  const pct = from === 0 ? 0 : (diff / Math.abs(from)) * 100;
  return `${sign}${fmtNum(Math.abs(diff), decimals)} (${sign}${fmtNum(Math.abs(pct), 1)}%)`;
}
