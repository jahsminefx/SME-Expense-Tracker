# SpendPilot 🇳🇬 ✈️
> **SME Expense Recording, Organization, & Analytics Platform for Nigerian Businesses**

SpendPilot is a modern, responsive, full-stack web application designed specifically for Nigerian Small & Medium Enterprises (SMEs). It enables business owners to record expenditures in Nigerian Naira (₦), track payment methods (Bank Transfer, POS, Cash, Mobile Money, Debit Card), organize expenses into custom or default categories, visualize spending trends, and generate analytics reports.

---

## 🌟 Key Features

### 🔐 1. User Authentication & Profile
- **Registration**: Auto-seeds 8 default Nigerian SME categories upon signup (Transport 🚗, Fuel ⛽, Office Supplies 📦, Utilities 💡, Salaries 💸, Marketing 📣, Rent 🏢, Miscellaneous 🧩).
- **Login & JWT**: Secure session handling with Bcrypt password hashing and JWT token authorization.
- **Profile Management**: Update business name, email, and change account passwords seamlessly.

### 📊 2. SME Dashboard
- **Total Expenses**: All-time aggregated business spend.
- **Expenses This Month**: Real-time spending for current calendar month.
- **Top Spending Category**: Highlights highest expenditure category tag.
- **Recent Transactions Table**: Quick preview of 5 latest transactions with details trigger.

### 💸 3. Expense Management & Filtering
- **CRUD Operations**: Add, Edit, View Details, and Delete expenses.
- **Rich Data Fields**: Title, Description/Notes, Amount (₦), Category, Date, and Payment Method.
- **Advanced Search & Filters**: Live search by title or description; filter by category, payment method (Bank Transfer, POS, Cash, etc.), or date range.

### 🏷️ 4. Category Management
- **Default & Custom Tags**: Built-in default tags + ability to add custom tags with custom color swatches.
- **Management**: Rename categories, edit color swatches, or delete custom categories.

### 📈 5. Interactive Analytics & Reports
- **Pie Chart**: Visual distribution of expense breakdown by category with tooltips & percentage shares.
- **Bar Chart**: 6-Month monthly spending trend analysis using Recharts.
- **Export & Print**: One-click print/export view for financial record keeping.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router DOM v6, Recharts, Lucide React Icons, Vanilla CSS Design System.
- **Backend**: Node.js, Express.js, JWT, BcryptJS, SQLite / Prisma ORM compatible.
- **Database**: SQLite (`dev.db`) out-of-the-box local setup, PostgreSQL production ready.

---

## 🚀 Quick Start Instructions

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### 1. Install & Start Backend Server
```bash
cd server
npm install
npm start
```
The backend API will run at `http://localhost:5000`.

### 2. Install & Start Frontend Client
```bash
cd client
npm install
npm run dev
```
The React application will launch at `http://localhost:3000`.

---

## 📁 Project Structure

```
SME-Expense-tracker/
├── server/
│   ├── src/
│   │   ├── db.js                 # SQLite database initialization
│   │   ├── middleware/
│   │   │   └── authMiddleware.js # JWT authentication middleware
│   │   ├── routes/
│   │   │   ├── auth.js           # Register, Login, Me endpoints
│   │   │   ├── expenses.js       # Expense CRUD & filtering endpoints
│   │   │   ├── categories.js     # Category CRUD endpoints
│   │   │   ├── reports.js        # Dashboard & Analytics report endpoints
│   │   │   └── users.js          # Profile & Password endpoints
│   │   └── index.js              # Express app entry point
│   ├── prisma/
│   │   └── schema.prisma         # Prisma schema
│   ├── .env                      # Environment variables
│   └── package.json
│
└── client/
    ├── src/
    │   ├── api/                  # API fetch wrapper & Naira formatting
    │   ├── context/              # AuthContext provider
    │   ├── components/           # Sidebar, Navbar, Modals, Toast
    │   ├── pages/                # Login, Register, Dashboard, Expenses, Categories, Reports, Profile
    │   ├── App.jsx               # React Router configuration
    │   ├── main.jsx
    │   └── index.css             # Design system & visual theme
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 📝 License
Created for Nigerian SMEs to simplify business accounting.
