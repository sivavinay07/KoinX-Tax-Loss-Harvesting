import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/formatters';

// ----- Skeleton Loader -----
function SkeletonCard({ variant }) {
  const isAfter = variant === 'after';
  return (
    <div className={`gains-card gains-card--${variant}`}>
      <div className="gains-card-title" style={{ opacity: 0.6 }}>
        {isAfter ? 'After Harvesting' : 'Pre Harvesting'}
      </div>
      <div className="gains-table">
        {[1, 2, 3].map(i => (
          <div key={i} className="gains-row">
            <div className={`skeleton`} style={{ height: 14, width: `${60 + i * 10}%`, borderRadius: 4 }} />
            <div className={`skeleton`} style={{ height: 14, width: 70, borderRadius: 4 }} />
            <div className={`skeleton`} style={{ height: 14, width: 70, borderRadius: 4 }} />
          </div>
        ))}
      </div>
      <div className="realised-section">
        <div className="realised-row">
          <div className={`skeleton`} style={{ height: 16, width: '45%', borderRadius: 4 }} />
          <div className={`skeleton`} style={{ height: 26, width: 100, borderRadius: 4 }} />
        </div>
      </div>
    </div>
  );
}

// ----- Gains Table Row -----
function GainsRow({ label, shortTerm, longTerm, isNet, isLoss }) {
  return (
    <div className={`gains-row ${isNet ? 'gains-row--net' : ''}`}>
      <span className="gains-row-label">{label}</span>
      <span className={`gains-row-value ${isLoss && !isNet ? 'is-loss' : ''}`}>
        {isLoss && !isNet && shortTerm !== 0 ? '-' : ''}{formatCurrency(Math.abs(shortTerm))}
      </span>
      <span className={`gains-row-value ${isLoss && !isNet ? 'is-loss' : ''}`}>
        {isLoss && !isNet && longTerm !== 0 ? '-' : ''}{formatCurrency(Math.abs(longTerm))}
      </span>
    </div>
  );
}

// ----- Pre Harvesting Card -----
function PreHarvestingCard() {
  const { capitalGainsLoading, capitalGainsError, preGains, preStats, retryCapitalGains } = useApp();

  if (capitalGainsLoading) return <SkeletonCard variant="pre" />;

  if (capitalGainsError) {
    return (
      <div className="gains-card gains-card--pre">
        <div className="error-container" style={{ padding: '24px 0' }}>
          <div className="error-icon">⚠️</div>
          <div className="error-title">Failed to load capital gains</div>
          <button className="retry-btn" onClick={retryCapitalGains}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="gains-card gains-card--pre" role="region" aria-label="Pre Harvesting Capital Gains">
      <h2 className="gains-card-title">Pre Harvesting</h2>

      <div className="gains-table">
        {/* Header row */}
        <div className="gains-table-header">
          <span className="gains-table-header-label" style={{ textAlign: 'left' }}></span>
          <span className="gains-table-header-label">Short-term</span>
          <span className="gains-table-header-label">Long-term</span>
        </div>

        {/* Profits */}
        <GainsRow
          label="Profits"
          shortTerm={preGains.stcg.profits}
          longTerm={preGains.ltcg.profits}
        />

        {/* Losses */}
        <GainsRow
          label="Losses"
          shortTerm={preGains.stcg.losses}
          longTerm={preGains.ltcg.losses}
          isLoss={true}
        />

        <div className="gains-divider" />

        {/* Net Capital Gains */}
        <GainsRow
          label="Net Capital Gains"
          shortTerm={preStats.stcgNet}
          longTerm={preStats.ltcgNet}
          isNet={true}
        />
      </div>

      <div className="realised-section">
        <div className="realised-row">
          <span className="realised-label">Realised Capital Gains:</span>
          <span className="realised-value">
            {formatCurrency(preStats.realised)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ----- After Harvesting Card -----
function AfterHarvestingCard() {
  const {
    capitalGainsLoading,
    capitalGainsError,
    afterGains,
    afterStats,
    preStats,
    showSavings,
    savings,
    retryCapitalGains,
  } = useApp();

  if (capitalGainsLoading) return <SkeletonCard variant="after" />;

  if (capitalGainsError) {
    return (
      <div className="gains-card gains-card--after" role="region" aria-label="After Harvesting Capital Gains">
        <h2 className="gains-card-title">After Harvesting</h2>
        <div className="error-container" style={{ padding: '24px 0' }}>
          <div className="error-title" style={{ color: 'white' }}>Failed to load data</div>
          <button className="retry-btn" onClick={retryCapitalGains} style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="gains-card gains-card--after" role="region" aria-label="After Harvesting Capital Gains">
      <h2 className="gains-card-title">After Harvesting</h2>

      <div className="gains-table">
        {/* Header row */}
        <div className="gains-table-header">
          <span className="gains-table-header-label" style={{ textAlign: 'left' }}></span>
          <span className="gains-table-header-label">Short-term</span>
          <span className="gains-table-header-label">Long-term</span>
        </div>

        {/* Profits */}
        <GainsRow
          label="Profits"
          shortTerm={afterGains.stcg.profits}
          longTerm={afterGains.ltcg.profits}
        />

        {/* Losses */}
        <GainsRow
          label="Losses"
          shortTerm={afterGains.stcg.losses}
          longTerm={afterGains.ltcg.losses}
          isLoss={true}
        />

        <div className="gains-divider" />

        {/* Net Capital Gains */}
        <GainsRow
          label="Net Capital Gains"
          shortTerm={afterStats.stcgNet}
          longTerm={afterStats.ltcgNet}
          isNet={true}
        />
      </div>

      <div className="realised-section">
        <div className="realised-row">
          <span className="realised-label">Effective Capital Gains:</span>
          <span className="realised-value">
            {afterStats.realised < 0 ? '-' : ''}
            {formatCurrency(Math.abs(afterStats.realised))}
          </span>
        </div>
      </div>

      {showSavings && (
        <div className="savings-message" aria-live="polite" aria-label={`You are going to save up to ${formatCurrency(savings)}`}>
          <span className="savings-emoji">🎉</span>
          <span className="savings-text">
            You are going to save upto{' '}
            <span className="savings-amount">{formatCurrency(savings)}</span>
          </span>
        </div>
      )}
    </div>
  );
}

// ----- Main Export -----
export default function CapitalGainsCards() {
  return (
    <div className="gains-cards-row">
      <PreHarvestingCard />
      <AfterHarvestingCard />
    </div>
  );
}
