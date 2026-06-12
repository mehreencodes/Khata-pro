# Quick Khata 📒

A modern, offline-first invoicing and ledger app built for small Pakistani businesses — shopkeepers, home-based sellers, and freelancers who need a simple way to track sales, customer accounts, and payments.

![Quick Khata](public/icon.png)

🔗 **Live Demo:** [https://khata-pro-gamma.vercel.app/](https://khata-pro-gamma.vercel.app/)

## ✨ Features

- **Dashboard** — Real-time business overview with revenue charts, payment status breakdown, and top customers
- **New Invoice** — Create invoices with live receipt preview, save customer details automatically
- **Khata Book** — Track every customer's account — paid, pending, and partial balances
- **Reports & Analytics** — Weekly activity, category-wise sales, revenue vs target charts
- **Customers** — Searchable customer directory with order history and payment status
- **Shop Info** — Customize your business details, logo, and receipt branding
- **Settings** — Font size, sidebar layout, invoice numbering, currency, and data backup

## 🎨 Design

- Dark theme with emerald accent
- Fully responsive — works on desktop, tablet, and mobile
- Collapsible sidebar (compact/normal modes)
- Smooth animations and transitions

## 💾 Data Storage

All data is stored locally in your browser using `localStorage` — fully offline, no internet required, no backend needed.

- Export your data as JSON (full backup) or CSV (invoices)
- Import previous backups anytime
- Clear invoices or all data with confirmation safeguards

## 🛠️ Tech Stack

- **React** + **Vite**
- **React Router** for navigation
- **Recharts** for data visualization
- **Lucide React** for icons
- Plain CSS with custom theming (no CSS framework dependency)

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/mehreencodes/Khata-pro.git

# Navigate to project folder
cd Khata-pro

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build for Production

```bash
npm run build
```

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/dashboard` | Business overview, charts, quick actions |
| New Invoice | `/invoice` | Create and save invoices |
| Khata Book | `/khata` | Customer ledger and payment tracking |
| Reports | `/reports` | Sales analytics and trends |
| Customers | `/customers` | Customer directory |
| Shop Info | `/shop` | Business profile and branding |
| Settings | `/settings` | App preferences and data management |

## 📄 License

This project is open source and available for personal and educational use.

---

Made with ❤️ by **Mehreen**
