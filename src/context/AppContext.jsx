import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { fetchHoldings, fetchCapitalGains } from '../api/mockApi';

// ============================================================
// State Shape
// ============================================================
const initialState = {
  // API data
  holdings: [],
  capitalGains: null,

  // Loading / Error
  holdingsLoading: true,
  capitalGainsLoading: true,
  holdingsError: null,
  capitalGainsError: null,

  // UI State
  selectedHoldings: new Set(), // Set of holding indices (unique id based on index)
  showAllHoldings: false,
  disclaimerOpen: false,
};

// ============================================================
// Action Types
// ============================================================
const ACTIONS = {
  SET_HOLDINGS: 'SET_HOLDINGS',
  SET_HOLDINGS_LOADING: 'SET_HOLDINGS_LOADING',
  SET_HOLDINGS_ERROR: 'SET_HOLDINGS_ERROR',
  SET_CAPITAL_GAINS: 'SET_CAPITAL_GAINS',
  SET_CAPITAL_GAINS_LOADING: 'SET_CAPITAL_GAINS_LOADING',
  SET_CAPITAL_GAINS_ERROR: 'SET_CAPITAL_GAINS_ERROR',
  TOGGLE_HOLDING: 'TOGGLE_HOLDING',
  SELECT_ALL_HOLDINGS: 'SELECT_ALL_HOLDINGS',
  DESELECT_ALL_HOLDINGS: 'DESELECT_ALL_HOLDINGS',
  TOGGLE_SHOW_ALL: 'TOGGLE_SHOW_ALL',
  TOGGLE_DISCLAIMER: 'TOGGLE_DISCLAIMER',
};

// ============================================================
// Reducer
// ============================================================
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_HOLDINGS:
      return { ...state, holdings: action.payload, holdingsLoading: false, holdingsError: null };

    case ACTIONS.SET_HOLDINGS_LOADING:
      return { ...state, holdingsLoading: action.payload };

    case ACTIONS.SET_HOLDINGS_ERROR:
      return { ...state, holdingsError: action.payload, holdingsLoading: false };

    case ACTIONS.SET_CAPITAL_GAINS:
      return { ...state, capitalGains: action.payload, capitalGainsLoading: false, capitalGainsError: null };

    case ACTIONS.SET_CAPITAL_GAINS_LOADING:
      return { ...state, capitalGainsLoading: action.payload };

    case ACTIONS.SET_CAPITAL_GAINS_ERROR:
      return { ...state, capitalGainsError: action.payload, capitalGainsLoading: false };

    case ACTIONS.TOGGLE_HOLDING: {
      const newSelected = new Set(state.selectedHoldings);
      if (newSelected.has(action.payload)) {
        newSelected.delete(action.payload);
      } else {
        newSelected.add(action.payload);
      }
      return { ...state, selectedHoldings: newSelected };
    }

    case ACTIONS.SELECT_ALL_HOLDINGS: {
      const allIds = new Set(action.payload);
      return { ...state, selectedHoldings: allIds };
    }

    case ACTIONS.DESELECT_ALL_HOLDINGS:
      return { ...state, selectedHoldings: new Set() };

    case ACTIONS.TOGGLE_SHOW_ALL:
      return { ...state, showAllHoldings: !state.showAllHoldings };

    case ACTIONS.TOGGLE_DISCLAIMER:
      return { ...state, disclaimerOpen: !state.disclaimerOpen };

    default:
      return state;
  }
}

// ============================================================
// Context
// ============================================================
const AppContext = createContext(null);

// ============================================================
// Derived Calculations
// ============================================================

/**
 * Compute "After Harvesting" capital gains based on selected holdings.
 * For each selected holding:
 *   - stcg.gain > 0 → add to stcg.profits
 *   - stcg.gain < 0 → add absolute value to stcg.losses
 *   - ltcg.gain > 0 → add to ltcg.profits
 *   - ltcg.gain < 0 → add absolute value to ltcg.losses
 */
export function computeAfterHarvestingGains(capitalGains, holdings, selectedIds) {
  if (!capitalGains) return null;

  let stcgProfits = capitalGains.capitalGains.stcg.profits;
  let stcgLosses = capitalGains.capitalGains.stcg.losses;
  let ltcgProfits = capitalGains.capitalGains.ltcg.profits;
  let ltcgLosses = capitalGains.capitalGains.ltcg.losses;

  for (const id of selectedIds) {
    const holding = holdings[id];
    if (!holding) continue;

    const stcgGain = holding.stcg.gain;
    const ltcgGain = holding.ltcg.gain;

    if (stcgGain > 0) {
      stcgProfits += stcgGain;
    } else if (stcgGain < 0) {
      stcgLosses += Math.abs(stcgGain);
    }

    if (ltcgGain > 0) {
      ltcgProfits += ltcgGain;
    } else if (ltcgGain < 0) {
      ltcgLosses += Math.abs(ltcgGain);
    }
  }

  return {
    stcg: { profits: stcgProfits, losses: stcgLosses },
    ltcg: { profits: ltcgProfits, losses: ltcgLosses },
  };
}

export function computeNetAndRealised(gainsData) {
  const stcgNet = gainsData.stcg.profits - gainsData.stcg.losses;
  const ltcgNet = gainsData.ltcg.profits - gainsData.ltcg.losses;
  const realised = stcgNet + ltcgNet;
  return { stcgNet, ltcgNet, realised };
}

// ============================================================
// Provider
// ============================================================
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Fetch holdings
  const loadHoldings = useCallback(async () => {
    dispatch({ type: ACTIONS.SET_HOLDINGS_LOADING, payload: true });
    try {
      const data = await fetchHoldings();
      // Sort by absolute total gain (stcg + ltcg) descending for logical ordering
      const sorted = data.sort((a, b) => {
        const gainA = Math.abs(a.stcg.gain) + Math.abs(a.ltcg.gain);
        const gainB = Math.abs(b.stcg.gain) + Math.abs(b.ltcg.gain);
        return gainB - gainA;
      });
      dispatch({ type: ACTIONS.SET_HOLDINGS, payload: sorted });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_HOLDINGS_ERROR, payload: err.message });
    }
  }, []);

  // Fetch capital gains
  const loadCapitalGains = useCallback(async () => {
    dispatch({ type: ACTIONS.SET_CAPITAL_GAINS_LOADING, payload: true });
    try {
      const data = await fetchCapitalGains();
      dispatch({ type: ACTIONS.SET_CAPITAL_GAINS, payload: data });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_CAPITAL_GAINS_ERROR, payload: err.message });
    }
  }, []);

  useEffect(() => {
    loadHoldings();
    loadCapitalGains();
  }, [loadHoldings, loadCapitalGains]);

  // Actions
  const toggleHolding = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_HOLDING, payload: id });
  }, []);

  const selectAllHoldings = useCallback((ids) => {
    dispatch({ type: ACTIONS.SELECT_ALL_HOLDINGS, payload: ids });
  }, []);

  const deselectAllHoldings = useCallback(() => {
    dispatch({ type: ACTIONS.DESELECT_ALL_HOLDINGS });
  }, []);

  const toggleShowAll = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_SHOW_ALL });
  }, []);

  const toggleDisclaimer = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_DISCLAIMER });
  }, []);

  // Derived state
  const preGains = state.capitalGains
    ? { stcg: state.capitalGains.capitalGains.stcg, ltcg: state.capitalGains.capitalGains.ltcg }
    : null;

  const afterGains = computeAfterHarvestingGains(
    state.capitalGains,
    state.holdings,
    state.selectedHoldings
  );

  const preStats = preGains ? computeNetAndRealised(preGains) : null;
  const afterStats = afterGains ? computeNetAndRealised(afterGains) : null;

  const savings = preStats && afterStats
    ? preStats.realised - afterStats.realised
    : 0;

  const showSavings = savings > 0;

  const value = {
    // State
    holdings: state.holdings,
    capitalGains: state.capitalGains,
    holdingsLoading: state.holdingsLoading,
    capitalGainsLoading: state.capitalGainsLoading,
    holdingsError: state.holdingsError,
    capitalGainsError: state.capitalGainsError,
    selectedHoldings: state.selectedHoldings,
    showAllHoldings: state.showAllHoldings,
    disclaimerOpen: state.disclaimerOpen,

    // Derived
    preGains,
    afterGains,
    preStats,
    afterStats,
    savings,
    showSavings,

    // Actions
    toggleHolding,
    selectAllHoldings,
    deselectAllHoldings,
    toggleShowAll,
    toggleDisclaimer,
    retryHoldings: loadHoldings,
    retryCapitalGains: loadCapitalGains,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
