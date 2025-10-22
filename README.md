# GreenFin - Green Finance Dashboard

A comprehensive, interactive web application for tracking, managing, and analyzing green investments. Make informed decisions about sustainable finance with real-time insights, portfolio benchmarking, watchlist management, and goal tracking.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/react-18.2.0-blue)

---

## 🌱 About GreenFin

**GreenFin** is a modern dashboard designed for eco-conscious investors who want to:
- Track their green investment portfolio in real-time
- Monitor environmental and financial impact metrics
- Compare performance against green investment benchmarks
- Set and track sustainability goals
- Discover new green investment opportunities
- Receive intelligent notifications about portfolio events

Perfect for individual investors, financial advisors, and organizations committed to sustainable and impact investing.

---

## ✨ Key Features

### 1. 🔔 Real-Time Alerts & Notifications
- **Smart Notifications**: Monitor portfolio milestones, dividend payments, and ESG improvements
- **Market Alerts**: Receive notifications about market volatility and news updates
- **Notification Center**: View all notifications with unread badge counter
- **Interactive Management**: Mark notifications as read or dismiss them
- **Categories**: Milestones, dividends, ESG updates, market alerts, and news

### 2. 📊 Portfolio Comparison & Benchmarking
- **Performance Chart**: Multi-line comparison chart showing your portfolio vs benchmarks
- **Benchmark Cards**: Compare returns against Market Average and ESG Index
- **Outperformance Metrics**: Track how much you're beating the benchmarks
- **6-Month & YTD Returns**: Monitor performance across different timeframes
- **Visual Analytics**: Color-coded performance indicators

### 3. ⭐ Watchlist & Favorites
- **Personalized Watchlist**: Create a list of investments you're tracking
- **4 Sample Investments**: SolarPower Inc, WindTech Solutions, EcoWater Systems, GreenTech Battery
- **Real-Time Updates**: Price changes, percentage gains/losses
- **ESG Ratings**: Visual progress bars showing environmental scores
- **Quick Actions**: Add to portfolio or remove from watchlist with one click
- **Sector Information**: Organized by investment sector

### 4. 🎯 Investment Goals & Targets
- **4 Goal Types**:
  - Carbon Offset Targets (environmental impact)
  - Annual Return Goals (financial targets)
  - ESG Score Targets (sustainability metrics)
  - Green Investment Amount Goals (total investment targets)
- **Progress Tracking**: Visual progress bars with percentage completion
- **Goal Summary**: Dashboard showing active goals, on-track goals, and average progress
- **Deadline Management**: Track when each goal should be completed
- **Remaining Metrics**: See how much more you need to achieve each goal

---

## 🛠 Tech Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | Frontend Framework | 18.2.0 |
| **Recharts** | Data Visualization & Charts | 2.10.3 |
| **Lucide React** | UI Icons | 0.294.0 |
| **Tailwind CSS** | Styling & Design | Built-in |
| **Create React App** | Build Tool | 5.0.1 |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14.0 or higher)
- **npm** (v6.0 or higher)
- **Git**
- Any modern web browser

Verify installation:
```bash
node --version
npm --version
git --version
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/seonglinchua/green-finance-dashboard.git
cd green-finance-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

This installs all required packages including React, Recharts, and Lucide React icons.

### 3. Start Development Server

```bash
npm start
```

The application opens automatically at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

---

## 📁 Project Structure

```
green-finance-dashboard/
├── public/
│   ├── index.html              # Main HTML file
│   └── favicon.ico             # App icon
├── src/
│   ├── App.js                  # Main dashboard component (all 4 features)
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Project dependencies
├── .gitignore                  # Git ignore rules
├── README.md                   # Documentation
└── node_modules/               # Installed packages
```

---

## 💡 How to Use

### Dashboard Navigation

**Header Controls:**
- **Timeframe Selector**: Switch between 3m, 6m, 1y, and all-time views
- **Star Icon**: Open/close your watchlist sidebar
- **Bell Icon**: View notifications and alerts (unread badge shows count)

**Main Dashboard Sections:**

1. **KPI Cards** (Top)
   - Portfolio Value: Total green investment amount
   - Carbon Offset: Tons of CO₂ offset
   - Energy Saved: MWh of energy saved
   - ESG Score: Environmental rating out of 10

2. **Charts Section**
   - Investment Growth: Line chart of portfolio value over time
   - Portfolio Mix: Pie chart showing asset allocation
   - Carbon Offset Impact: Bar chart of CO₂ offset by quarter
   - Performance Comparison: Benchmark comparison chart

3. **Watchlist** (Right Sidebar)
   - View tracked investments
   - See ESG ratings with visual progress bars
   - Check price and change percentages
   - Add investments to portfolio
   - Remove from watchlist

4. **Investment Goals** (Bottom)
   - Track 4 active goals with progress bars
   - See remaining amounts to reach targets
   - View goals summary (Active, On Track, Average Progress)
   - Color-coded by goal type

5. **Impact Statistics** (Footer)
   - Total Green Impact: Amount invested
   - Active Investments: Number of opportunities
   - Community Impact: Lives affected

### Interactive Features

- **Click notifications** to view details or mark as read
- **Hover over cards** for smooth scale animations
- **Click watchlist items** to add to portfolio or remove
- **Watch progress bars** animate as you scroll

---

## 📊 Sample Data Overview

### Watchlist Items
| Company | Ticker | Price | Change | ESG Rating | Sector |
|---------|--------|-------|--------|-----------|--------|
| SolarPower Inc | SLRP | $124.50 | +8.2% | 9.2/10 | Solar Energy |
| WindTech Solutions | WDTX | $89.75 | +5.4% | 8.8/10 | Wind Energy |
| EcoWater Systems | ECOW | $156.30 | +12.1% | 9.5/10 | Water Treatment |
| GreenTech Battery | GTBX | $67.20 | +3.9% | 8.5/10 | Battery Tech |

### Investment Goals Progress
| Goal | Target | Current | Progress | Deadline |
|------|--------|---------|----------|----------|
| Carbon Offset | 100 tons | 82.6 tons | 83% | Dec 2025 |
| Annual Return | 25% | 18.5% | 74% | Dec 2025 |
| ESG Score | 9.5/10 | 8.7/10 | 92% | Dec 2025 |
| Green Investment | $100K | $73K | 73% | Jun 2026 |

### Benchmark Comparison (6-Month)
- Your Portfolio: **+62.2%** ⭐ (Outperforming)
- Market Average: +45.8%
- ESG Index: +48.3%

---

## 🎨 Customization Guide

### Change Color Scheme

Edit the color mappings in `src/App.js`:

```javascript
const colorMap = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  green: 'bg-green-50 text-green-700 border-green-200',
  lime: 'bg-lime-50 text-lime-700 border-lime-200',
  teal: 'bg-teal-50 text-teal-700 border-teal-200',
};
```

### Update Sample Data

Modify the useState arrays:

```javascript
const [investmentData] = useState([
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  // Update with your actual data
]);
```

### Add New Investments

Update the watchlist array:

```javascript
const [watchlist, setWatchlist] = useState([
  {
    id: 5,
    name: 'Your Company',
    ticker: 'TICK',
    price: '$100.00',
    change: '+5%',
    esgRating: 9.0,
    sector: 'Your Sector',
    inPortfolio: false,
  },
  // Add more...
]);
```

---

## 🌐 Deployment Options

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Vercel will auto-detect and configure your React app.

### Deploy to Netlify

```bash
npm run build
# Visit netlify.com and drag the 'build' folder
```

### Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

---

## 📈 Features Roadmap

**Planned Enhancements:**
- [ ] Real API integration for live market data
- [ ] User authentication and accounts
- [ ] Portfolio analytics with AI insights
- [ ] Export reports (PDF, Excel, CSV)
- [ ] Mobile app version
- [ ] Dark mode theme
- [ ] Multi-currency support
- [ ] Social sharing capabilities
- [ ] Advanced filtering and search
- [ ] Risk assessment tools
- [ ] Tax reporting
- [ ] Portfolio rebalancing recommendations

---

## 🤝 Contributing

Contributions are welcome! Help make GreenFin better:

1. **Fork the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/green-finance-dashboard.git
   ```

2. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Commit changes**
   ```bash
   git commit -m "Add your feature description"
   ```

4. **Push to branch**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Open Pull Request**
   - Describe your changes
   - Link any related issues

---

## 🐛 Troubleshooting

### App not starting?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Port 3000 already in use?
```bash
npm start -- --port 3001
```

### Build errors?
```bash
npm install
npm run build
```

---

## 📄 License

This project is licensed under the **MIT License** - see LICENSE file for details.

Permission is hereby granted to use, modify, and distribute this software freely.

---

## 📞 Support & Contact

**Have questions or found a bug?**

- 🐛 [Open an Issue](https://github.com/seonglinchua/green-finance-dashboard/issues)
- 📧 Check GitHub discussions
- 📖 Review code comments and documentation

---

## 👨‍💻 Author

**Seonglinchua**

- GitHub: [@seonglinchua](https://github.com/seonglinchua)
- Repository: [green-finance-dashboard](https://github.com/seonglinchua/green-finance-dashboard)

---

## 🌍 Make a Difference

Join the sustainable finance movement! Use GreenFin to:
- ✅ Track your environmental impact
- ✅ Make informed green investments
- ✅ Achieve your sustainability goals
- ✅ Support clean energy and green projects

**Every investment counts. Make it green. 🌱**

---

## 📚 Resources & References

- [React Official Documentation](https://react.dev)
- [Recharts Charting Library](https://recharts.org)
- [Tailwind CSS Framework](https://tailwindcss.com)
- [Lucide React Icons](https://lucide.dev)
- [UN Sustainable Development Goals](https://sdgs.un.org)
- [ESG Investing Guide](https://www.investopedia.com/terms/e/esg.asp)
- [Green Finance Overview](https://www.unep.org/regions/africa/green-finance)

---

**Last Updated:** October 2025
**Version:** 1.0.0
**Status:** Active Development
**Features Completed:** 4/4 ✅

---

## 🚀 Quick Links

- [GitHub Repository](https://github.com/seonglinchua/green-finance-dashboard)
- [View Live Demo](#) (Coming soon)
- [Report Issues](https://github.com/seonglinchua/green-finance-dashboard/issues)
- [Feature Requests](https://github.com/seonglinchua/green-finance-dashboard/issues)

---

**Thank you for using GreenFin! Happy investing. 🌿**
