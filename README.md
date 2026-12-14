# BUDGETWISE – Personal Budget Planner

A budget planner with income and expense tracking, category budgets, savings goals and reports. Orange, black and cream design. Amounts are in Indian rupees (₹).

## Project structure
```
budgetwise/
├── index.html                 Page markup
├── css/
│   ├── base.css               Design tokens, dark theme, reset, typography
│   ├── layout.css             Header, hero, sections, band, marquee, footer
│   ├── components.css         Buttons, cards, panels, bars, forms, tables, charts
│   └── responsive.css         Tablet/mobile and reduced-motion rules
├── js/
│   ├── config/constants.js    Categories, colors, icons, feature cards
│   ├── data/store.js          App state, sample data, localStorage load/save
│   ├── utils/helpers.js       Currency format, toast, sums, select options, progress bar
│   ├── features/
│   │   ├── dashboard.js       Stats, charts, recent transactions
│   │   ├── transactions.js    History, filters, add/edit/delete
│   │   ├── budget.js          Category limits and warnings
│   │   ├── goals.js           Savings goals
│   │   └── reports.js         Reports and savings growth
│   └── main.js                Entry point and event wiring
├── README.md
└── .gitignore
```
Scripts are plain files loaded in order from `index.html` (no build step), so the site also works when opened directly from disk.

## Run locally
Open `index.html` in a browser. No build step or dependencies.

## Data
Saved in the browser's localStorage (key `bw2`). Nothing is sent to a server.

## Deploy with GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main` / root.

Made with ❤️ by Ayushi Sharma, Arpita Katare, Avanee Vishwakarma and Deependra Bhatewara
