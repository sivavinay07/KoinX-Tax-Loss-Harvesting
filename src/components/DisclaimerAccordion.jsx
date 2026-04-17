import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function DisclaimerAccordion() {
  const { disclaimerOpen, toggleDisclaimer } = useApp();
  const [tooltipVisible, setTooltipVisible] = useState(false);

  return (
    <div className="disclaimer-accordion" role="region" aria-label="Important Notes and Disclaimers">
      <button
        className="disclaimer-header"
        onClick={toggleDisclaimer}
        aria-expanded={disclaimerOpen}
        id="disclaimer-toggle"
      >
        <span className="disclaimer-header-left">
          <span className="disclaimer-icon" aria-hidden="true">i</span>
          <span className="disclaimer-title">Important Notes &amp; Disclaimers</span>
        </span>
        <svg
          className={`disclaimer-chevron ${disclaimerOpen ? 'open' : ''}`}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {disclaimerOpen && (
        <div className="disclaimer-body" role="region" aria-labelledby="disclaimer-toggle">
          <ul className="disclaimer-list">
            <li>
              Tax-loss harvesting is currently not allowed under Indian tax regulations.
              Please consult your tax advisor before making any decisions.
            </li>
            <li>
              Tax harvesting does not apply to derivatives or futures. These are handled
              separately as business income under tax rules.
            </li>
            <li>
              Price and market value data is fetched from Coingecko, not from individual
              exchanges. As a result, values may slightly differ from the ones on your exchange.
            </li>
            <li>
              Some countries do not have a short-term / long-term bifurcation. For now,
              we are calculating everything as long-term.
            </li>
            <li>
              Only realized losses are considered for harvesting. Unrealized losses in
              held assets are not counted.
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
