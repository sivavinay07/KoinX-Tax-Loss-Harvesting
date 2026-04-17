import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import DisclaimerAccordion from './components/DisclaimerAccordion';
import CapitalGainsCards from './components/CapitalGainsCards';
import HoldingsTable from './components/HoldingsTable';

function HowItWorksLink() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClose = () => setShowTooltip(false);

  return (
    <>
      {/* Click-outside overlay */}
      {showTooltip && (
        <div className="tooltip-overlay" onClick={handleClose} aria-hidden="true" />
      )}

      <div className="tooltip-container">
        <a
          href="#"
          className={`how-it-works-link ${showTooltip ? 'active' : ''}`}
          onClick={e => {
            e.preventDefault();
            setShowTooltip(prev => !prev);
          }}
          aria-label="How does tax loss harvesting work?"
          aria-expanded={showTooltip}
          id="how-it-works-link"
        >
          How it works?
        </a>

        {showTooltip && (
          <div className="tooltip-box" role="tooltip" id="how-it-works-tooltip">
            <p>
              Tax loss harvesting is a strategy where you sell investments at a loss
              to offset capital gains taxes. By strategically selecting loss-making
              holdings, you can reduce your overall tax liability for the year.
              <a
                href="#"
                className="tooltip-know-more"
                onClick={e => e.preventDefault()}
              >
                Know More
              </a>
            </p>
          </div>
        )}
      </div>
    </>
  );
}


function TaxHarvestingPage() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content" id="main-content">
        {/* Page Header */}
        <header className="page-header">
          <div className="page-title-row">
            <h1 className="page-title">Tax Harvesting</h1>
            <HowItWorksLink />
          </div>
        </header>

        {/* Disclaimer */}
        <DisclaimerAccordion />

        {/* Capital Gains Cards */}
        <CapitalGainsCards />

        {/* Holdings Table */}
        <HoldingsTable />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <TaxHarvestingPage />
    </AppProvider>
  );
}
