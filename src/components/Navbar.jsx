import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  // Apply theme on mount and toggle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Set initial theme attribute on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);



  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        {/* Logo */}
        <a className="navbar-logo" href="/" aria-label="KoinX Home">
          <span className="logo-text">
            <span className="logo-koin">Koin</span>
            <span className="logo-x">X</span>
            <sup className="logo-registered">®</sup>
          </span>
        </a>

        {/* Right side: Theme Toggle + Menu */}
        <div className="navbar-right">
          {/* Segmented Pill Theme Toggle */}
          <div
            className="theme-pill-toggle"
            role="group"
            aria-label="Theme switcher"
          >
            {/* Sun / Light mode button */}
            <button
              className={`theme-pill-btn ${!isDark ? 'theme-pill-btn--active' : ''}`}
              onClick={() => { setIsDark(false); }}
              aria-label="Switch to light mode"
              aria-pressed={!isDark}
              id="light-mode-button"
            >
              {/* Colorful sun icon: blue circle + yellow sun */}
              <span className="theme-pill-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="12" fill={!isDark ? '#2563EB' : 'transparent'} />
                  <circle cx="12" cy="12" r="4.5" fill="#FBBF24" />
                  {[0,45,90,135,180,225,270,315].map((deg, i) => (
                    <line
                      key={i}
                      x1={12 + 6.5 * Math.cos((deg * Math.PI) / 180)}
                      y1={12 + 6.5 * Math.sin((deg * Math.PI) / 180)}
                      x2={12 + 8.5 * Math.cos((deg * Math.PI) / 180)}
                      y2={12 + 8.5 * Math.sin((deg * Math.PI) / 180)}
                      stroke="#FBBF24"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  ))}
                </svg>
              </span>
            </button>

            {/* Moon / Dark mode button */}
            <button
              className={`theme-pill-btn ${isDark ? 'theme-pill-btn--active' : ''}`}
              onClick={() => { setIsDark(true); }}
              aria-label="Switch to dark mode"
              aria-pressed={isDark}
              id="dark-mode-button"
            >
              <span className="theme-pill-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                    fill={isDark ? '#93C5FD' : '#9CA3AF'}
                  />
                </svg>
              </span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="navbar-menu-btn"
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
