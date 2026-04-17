/**
 * Format a number as US Dollar currency string
 * @param {number} value
 * @param {object} options
 * @returns {string}
 */
export function formatCurrency(value, { showSign = false, compact = false } = {}) {
  if (value === null || value === undefined || isNaN(value)) return '$0';

  const abs = Math.abs(value);
  let formatted;

  if (compact && abs >= 1e9) {
    formatted = `$${(abs / 1e9).toFixed(2)}B`;
  } else if (compact && abs >= 1e6) {
    formatted = `$${(abs / 1e6).toFixed(2)}M`;
  } else if (compact && abs >= 1e3) {
    formatted = `$${(abs / 1e3).toFixed(2)}K`;
  } else {
    formatted = `$${abs.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  if (showSign) {
    return value < 0 ? `-${formatted}` : `+${formatted}`;
  }
  return value < 0 ? `-${formatted}` : formatted;
}

/**
 * Format a small number intelligently
 * @param {number} value
 * @returns {string}
 */
export function formatSmartNumber(value) {
  if (value === null || value === undefined || isNaN(value)) return '0';
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs < 1e-10) return value.toExponential(4);
  if (abs < 0.001) return value.toFixed(8);
  if (abs < 1) return value.toFixed(6);
  if (abs < 1000) return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Format holdings amount with coin symbol
 */
export function formatHolding(amount, coin) {
  const formatted = formatSmartNumber(amount);
  return `${formatted} ${coin}`;
}

/**
 * Format price per coin
 */
export function formatPrice(price) {
  if (price === null || price === undefined || isNaN(price)) return '$0';
  if (price < 0.01) return `$${price.toFixed(6)}`;
  if (price < 1) return `$${price.toFixed(4)}`;
  return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Format gain/loss value with color class
 */
export function getGainClass(value) {
  if (value > 0) return 'positive';
  if (value < 0) return 'negative';
  return 'zero';
}

/**
 * Format gain value with sign
 */
export function formatGain(value) {
  const abs = Math.abs(value);
  let formatted;

  if (abs < 0.01 && abs > 0) {
    formatted = abs.toFixed(6);
  } else {
    formatted = abs.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  if (value > 0) return `+$${formatted}`;
  if (value < 0) return `-$${formatted}`;
  return `$${formatted}`;
}

/**
 * Get total current value of a holding
 */
export function getTotalCurrentValue(holding) {
  return holding.currentPrice * holding.totalHolding;
}

/**
 * Format current price compactly — $216.18K, $25.31M, $1.23B
 */
export function formatCompactPrice(price) {
  if (price === null || price === undefined || isNaN(price)) return '$0';
  const abs = Math.abs(price);
  if (abs >= 1e9) return `$${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `$${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `$${(abs / 1e3).toFixed(2)}K`;
  if (abs < 0.01) return `$${abs.toFixed(6)}`;
  if (abs < 1) return `$${abs.toFixed(4)}`;
  return `$${abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Check if a URL is a valid image URL (for logo fallback)
 */
export function isDefaultLogo(url) {
  return url && url.includes('DefaultCoin');
}
