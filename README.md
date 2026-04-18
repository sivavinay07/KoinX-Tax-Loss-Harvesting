# KoinX — Tax Loss Harvesting Tool

> A responsive React application for identifying and optimizing tax loss harvesting opportunities in your crypto portfolio.

---

## 🚀 Live Demo

🔗 [View Deployed App](https://koin-x-tax-loss-harvesting-six.vercel.app/)

---

## ✨ Features

| Feature | Description |
|---|---|
| **Pre & After Harvesting Views** | Side-by-side capital gains comparison |
| **Real-time Updates** | After-harvesting card updates instantly on holding selection |
| **Holdings Table** | Fully selectable table with select-all functionality |
| **View All** | Initially shows 5 holdings, expandable to all 25+ |
| **Savings Calculator** | Shows "You're going to save ₹X" when tax reduction is achieved |
| **Loading Skeletons** | Smooth loading states for both API calls |
| **Error States** | Retry buttons for failed API calls |
| **Mobile Responsive** | Card-based mobile layout for holdings |
| **Disclaimer Accordion** | Collapsible notes & disclaimers section |

---

## 🛠️ Tech Stack

- ⚛️ **React 18** — powered by Vite
- 🎨 **Vanilla CSS** — custom design system (no framework)
- 🔄 **useContext + useReducer** — lightweight global state management
- 🔌 **Mock APIs** — Promise-based with simulated network latency

---

## 📦 Setup Instructions

### Prerequisites

- **Node.js** 18+
- **npm** (bundled with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/sivavinay07/KoinX-Tax-Loss-Harvesting.git
cd KoinX-Tax-Loss-Harvesting

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📁 Folder Structure

```
src/
├── api/
│   └── mockApi.js               # Mock API implementations (Holdings + Capital Gains)
├── components/
│   ├── Navbar.jsx               # Top navigation bar
│   ├── DisclaimerAccordion.jsx  # Collapsible disclaimer section
│   ├── CapitalGainsCards.jsx    # Pre & After harvesting cards
│   └── HoldingsTable.jsx        # Holdings table with selection
├── context/
│   └── AppContext.jsx           # Global state (useContext + useReducer)
├── utils/
│   └── formatters.js            # Currency & number formatting utilities
├── App.jsx                      # Root component
├── index.css                    # Global styles & design system
└── main.jsx                     # Entry point
```

---

## 🧮 Business Logic

### Capital Gains Calculation

**Pre Harvesting** — Values derived directly from the Capital Gains API:

```
Net STCG            = stcg.profits - stcg.losses
Net LTCG            = ltcg.profits - ltcg.losses
Realised Capital Gains = Net STCG + Net LTCG
```

**After Harvesting** — Recalculated per each selected holding:

| Condition | Action |
|---|---|
| `stcg.gain > 0` | Add to `stcg.profits` |
| `stcg.gain < 0` | Add absolute value to `stcg.losses` |
| `ltcg.gain > 0` | Add to `ltcg.profits` |
| `ltcg.gain < 0` | Add absolute value to `ltcg.losses` |

> **Savings message shown only when:** Pre-harvesting realised gains > After-harvesting effective gains

---

## 💡 Assumptions

1. Holdings are sorted by **absolute total gain** (STCG + LTCG) in descending order for logical display priority.
2. The **"Amount to Sell"** column shows the holding's `totalHolding` value when a row is selected.
3. Coin logos from `DefaultCoin.svg` URL are replaced with **color-coded letter avatars**.
4. Very small numbers (< `1e-10`) are displayed in scientific notation for readability.
5. The savings message **disappears** when after-harvesting gains ≥ pre-harvesting gains.

---

## 📸 Screenshots

*Screenshots will be added after deployment.*

---

## 📄 License

This project was built as part of the **KoinX Frontend Internship Assignment**.
