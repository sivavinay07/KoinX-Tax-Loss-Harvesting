import { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  formatGain,
  getGainClass,
  formatCurrency,
  formatSmartNumber,
  isDefaultLogo,
  formatPrice,
  formatCompactPrice,
} from '../utils/formatters';

const INITIAL_VISIBLE_COUNT = 5;

// ─── Asset Logo ──────────────────────────────────────────────────────────────
function AssetLogo({ logo, coin }) {
  const [imgError, setImgError] = useState(false);

  if (imgError || isDefaultLogo(logo)) {
    const colors = [
      ['#6366F1', '#8B5CF6'],
      ['#0EA5E9', '#0284C7'],
      ['#10B981', '#059669'],
      ['#F59E0B', '#D97706'],
      ['#EF4444', '#DC2626'],
      ['#8B5CF6', '#6D28D9'],
      ['#EC4899', '#DB2777'],
      ['#14B8A6', '#0D9488'],
    ];
    const idx = coin.charCodeAt(0) % colors.length;
    const [from, to] = colors[idx];
    return (
      <div
        className="asset-logo-fallback"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
        aria-label={coin}
      >
        {coin.replace('$', '').slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      className="asset-logo"
      src={logo}
      alt={coin}
      loading="lazy"
      onError={() => setImgError(true)}
    />
  );
}

// ─── Indeterminate Checkbox ───────────────────────────────────────────────────
function IndeterminateCheckbox({ checked, indeterminate, onChange, id, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      type="checkbox"
      id={id}
      className="custom-checkbox"
      checked={checked}
      onChange={onChange}
      aria-label={label}
    />
  );
}

// ─── Desktop Table Row ────────────────────────────────────────────────────────
function HoldingRow({ holding, index, isSelected, onToggle }) {
  const currentPrice = holding.currentPrice;

  return (
    <tr
      className={`holding-row ${isSelected ? 'row-selected' : ''}`}
      onClick={() => onToggle(index)}
      style={{ cursor: 'pointer' }}
    >
      <td className="td-checkbox" onClick={e => e.stopPropagation()}>
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={isSelected}
          onChange={() => onToggle(index)}
          id={`holding-checkbox-${index}`}
          aria-label={`Select ${holding.coinName}`}
        />
      </td>

      <td>
        <div className="asset-cell">
          <AssetLogo logo={holding.logo} coin={holding.coin} />
          <div className="asset-info">
            <span className="asset-name">{holding.coinName}</span>
            <span className="asset-symbol">{holding.coin}</span>
          </div>
        </div>
      </td>

      {/* Holdings / Current Market Rate */}
      <td className="holdings-cell">
        <span className="holdings-amount">
          {formatSmartNumber(holding.totalHolding)} {holding.coin}
        </span>
        <span className="holdings-price">
          {formatCompactPrice(holding.currentPrice)}/{holding.coin}
        </span>
      </td>

      {/* Total Current Value = currentPrice × totalHolding */}
      <td className="value-cell">
        {formatCurrency(holding.currentPrice * holding.totalHolding)}
      </td>

      <td className="gain-cell">
        <span className={`gain-value ${getGainClass(holding.stcg.gain)}`}>
          {formatGain(holding.stcg.gain)}
        </span>
        {holding.stcg.balance > 0 && (
          <span className="gain-balance">
            {formatSmartNumber(holding.stcg.balance)} {holding.coin}
          </span>
        )}
      </td>

      <td className="gain-cell">
        <span className={`gain-value ${getGainClass(holding.ltcg.gain)}`}>
          {formatGain(holding.ltcg.gain)}
        </span>
        {holding.ltcg.balance > 0 && (
          <span className="gain-balance">
            {formatSmartNumber(holding.ltcg.balance)} {holding.coin}
          </span>
        )}
      </td>

      <td className={`sell-cell ${isSelected ? 'has-value' : ''}`}>
        {isSelected ? `${formatSmartNumber(holding.totalHolding)} ${holding.coin}` : '-'}
      </td>
    </tr>
  );
}

// ─── Mobile Row Card ──────────────────────────────────────────────────────────
function MobileHoldingCard({ holding, index, isSelected, onToggle }) {
  const totalValue = holding.currentPrice * holding.totalHolding;

  return (
    <div
      className={`mobile-holding-row ${isSelected ? 'mobile-row-selected' : ''}`}
      onClick={() => onToggle(index)}
      role="row"
    >
      {/* Checkbox */}
      <div className="mobile-row-checkbox" onClick={e => e.stopPropagation()}>
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={isSelected}
          onChange={() => onToggle(index)}
          id={`mob-cb-${index}`}
          aria-label={`Select ${holding.coinName}`}
        />
      </div>

      {/* Logo */}
      <AssetLogo logo={holding.logo} coin={holding.coin} />

      {/* Name + symbol */}
      <div className="mobile-row-asset">
        <span className="asset-name">{holding.coinName}</span>
        <span className="asset-symbol">{holding.coin}</span>
      </div>

      {/* Holdings + current value */}
      <div className="mobile-row-holdings">
        <span className="holdings-amount">
          {formatSmartNumber(holding.totalHolding)} {holding.coin}
        </span>
        <span className="holdings-price">{formatCurrency(totalValue)}</span>
      </div>
    </div>
  );
}

// ─── Skeleton Loader ──────────────────────────────────────────────────────────
function SkeletonDesktop() {
  return (
    <div className="holdings-table-wrapper">
      <table className="holdings-table" aria-label="Loading holdings...">
        <thead>
          <tr>
            <th className="th-checkbox"><div className="skeleton" style={{ width: 17, height: 17, borderRadius: 4 }} /></th>
            <th>Asset</th>
            <th style={{ textAlign: 'right' }}>Holdings / Avg Buy Price</th>
            <th style={{ textAlign: 'right' }}>Total Current Value</th>
            <th style={{ textAlign: 'right' }}>Short-Term Gain</th>
            <th style={{ textAlign: 'right' }}>Long-Term Gain</th>
            <th style={{ textAlign: 'right' }}>Amount to Sell</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map(i => (
            <tr key={i}>
              <td><div className="skeleton" style={{ width: 17, height: 17, borderRadius: 4 }} /></td>
              <td>
                <div className="asset-cell">
                  <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div className="skeleton" style={{ width: 80, height: 13 }} />
                    <div className="skeleton" style={{ width: 50, height: 11 }} />
                  </div>
                </div>
              </td>
              {[...Array(5)].map((_, j) => (
                <td key={j}><div className="skeleton" style={{ width: '80%', height: 13, marginLeft: 'auto' }} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkeletonMobile() {
  return (
    <div>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="mobile-holding-row">
          <div className="mobile-row-checkbox">
            <div className="skeleton" style={{ width: 17, height: 17, borderRadius: 4 }} />
          </div>
          <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0 }} />
          <div className="mobile-row-asset">
            <div className="skeleton" style={{ width: 80, height: 13, marginBottom: 4 }} />
            <div className="skeleton" style={{ width: 40, height: 11 }} />
          </div>
          <div className="mobile-row-holdings" style={{ alignItems: 'flex-end' }}>
            <div className="skeleton" style={{ width: 80, height: 13, marginBottom: 4 }} />
            <div className="skeleton" style={{ width: 60, height: 11 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function HoldingsTable() {
  const {
    holdings,
    holdingsLoading,
    holdingsError,
    selectedHoldings,
    showAllHoldings,
    toggleHolding,
    selectAllHoldings,
    deselectAllHoldings,
    toggleShowAll,
    retryHoldings,
  } = useApp();

  const visibleHoldings = useMemo(() => {
    return showAllHoldings ? holdings : holdings.slice(0, INITIAL_VISIBLE_COUNT);
  }, [holdings, showAllHoldings]);

  const visibleIndices = useMemo(() => {
    return visibleHoldings.map(h => holdings.indexOf(h));
  }, [visibleHoldings, holdings]);

  const allVisibleSel = visibleIndices.length > 0 && visibleIndices.every(i => selectedHoldings.has(i));
  const someVisibleSel = visibleIndices.some(i => selectedHoldings.has(i));

  const handleSelectAll = () => {
    if (someVisibleSel) {
      // Indeterminate OR all-selected → deselect everything
      deselectAllHoldings();
    } else {
      // Nothing selected → select all visible
      const merged = [...new Set([...selectedHoldings, ...visibleIndices])];
      selectAllHoldings(merged);
    }
  };


  // ── Loading state ──
  if (holdingsLoading) {
    return (
      <section className="holdings-section" aria-label="Holdings">
        <div className="holdings-header">
          <h2 className="holdings-title">Holdings</h2>
        </div>
        {/* Desktop skeleton */}
        <div className="holdings-desktop-view">
          <SkeletonDesktop />
        </div>
        {/* Mobile skeleton */}
        <div className="holdings-mobile-view">
          <div className="mobile-table-header">
            <div className="skeleton" style={{ width: 17, height: 17, borderRadius: 4 }} />
            <div />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Asset</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', textAlign: 'right' }}>Holdings</span>
          </div>
          <SkeletonMobile />
        </div>
      </section>
    );
  }

  // ── Error state ──
  if (holdingsError) {
    return (
      <section className="holdings-section" aria-label="Holdings">
        <div className="holdings-header">
          <h2 className="holdings-title">Holdings</h2>
        </div>
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <div className="error-title">Failed to load holdings</div>
          <div className="error-message">{holdingsError}</div>
          <button className="retry-btn" onClick={retryHoldings}>Try Again</button>
        </div>
      </section>
    );
  }

  return (
    <section className="holdings-section" aria-label="Holdings">
      <div className="holdings-header">
        <h2 className="holdings-title">Holdings</h2>
        {selectedHoldings.size > 0 && (
          <span className="selected-count">{selectedHoldings.size} selected</span>
        )}
      </div>

      {/* ── Desktop Table (hidden on mobile via CSS) ── */}
      <div className="holdings-desktop-view">
        <div className="holdings-table-wrapper">
          <table className="holdings-table" aria-label="Holdings table">
            <thead>
              <tr>
                <th className="th-checkbox">
                  <IndeterminateCheckbox
                    id="select-all-checkbox"
                    checked={allVisibleSel}
                    indeterminate={someVisibleSel && !allVisibleSel}
                    onChange={handleSelectAll}
                    label="Select all holdings"
                  />
                </th>
                <th className="col-asset">Asset</th>
                <th className="col-holdings" style={{ textAlign: 'right' }}>
                  <div>Holdings</div>
                  <div className="th-sub">Current Market Rate</div>
                </th>
                <th className="col-price" style={{ textAlign: 'right' }}>Total Current Value</th>
                <th className="col-gain" style={{ textAlign: 'right' }}>Short-Term</th>
                <th className="col-gain" style={{ textAlign: 'right' }}>Long-Term</th>
                <th className="col-sell" style={{ textAlign: 'right' }}>Amount to Sell</th>
              </tr>
            </thead>
            <tbody>
              {visibleHoldings.map((holding, localIdx) => {
                const globalIdx = visibleIndices[localIdx];
                return (
                  <HoldingRow
                    key={`${holding.coin}-${globalIdx}`}
                    holding={holding}
                    index={globalIdx}
                    isSelected={selectedHoldings.has(globalIdx)}
                    onToggle={toggleHolding}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Mobile List (hidden on desktop via CSS) ── */}
      <div className="holdings-mobile-view">
        {/* Mobile column header */}
        <div className="mobile-table-header">
          <IndeterminateCheckbox
            id="mobile-select-all"
            checked={allVisibleSel}
            indeterminate={someVisibleSel && !allVisibleSel}
            onChange={handleSelectAll}
            label="Select all holdings"
          />
          {/* spacer for logo */}
          <div />
          <span>Asset</span>
          <span style={{ textAlign: 'right' }}>Holdings</span>
        </div>

        {visibleHoldings.map((holding, localIdx) => {
          const globalIdx = visibleIndices[localIdx];
          return (
            <MobileHoldingCard
              key={`mob-${holding.coin}-${globalIdx}`}
              holding={holding}
              index={globalIdx}
              isSelected={selectedHoldings.has(globalIdx)}
              onToggle={toggleHolding}
            />
          );
        })}
      </div>

      {/* ── View all / Show less ── */}
      {holdings.length > INITIAL_VISIBLE_COUNT && (
        <div className="view-all-section">
          <button
            className="view-all-btn"
            onClick={toggleShowAll}
            id="view-all-button"
            aria-expanded={showAllHoldings}
          >
            {showAllHoldings ? (
              <>
                Show Less
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 15l-6-6-6 6" />
                </svg>
              </>
            ) : (
              <>
                View All ({holdings.length})
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
