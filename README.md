# 💰 CoinTrack - Personal Expense Tracker

A modern, responsive expense tracking application built with **React**, **Chart.js**, and **Tailwind CSS**.

## 🖼 Main Screenshot

![CoinTrack Screenshot main](./Screenshot.jpeg)

## 🖼 Used Demo Screenshot

![CoinTrack Screenshot with analysis](./Screenshot_in-use.jpeg)

## 🖼 Editing Budget And Expenses Screenshot

![CoinTrack Screenshot (edit budget and expenses)](./Screenshot_edit.jpeg)

---

## 🚀 Features

- 💰 **Add, Edit, Delete Expenses** — Full CRUD operations for expense management  
- 📊 **Interactive Charts** — Visualize spending with Pie and Bar charts using Chart.js  
- 🎯 **Budget Tracking** — Set and monitor monthly budgets with progress indicators  
- 📱 **Fully Responsive** — Works perfectly on desktop, tablet, and mobile  
- 💾 **Local Storage** — Data persists in your browser  
- 🏷️ **Expense Categorization** — Organize expenses into categories  
- 🔍 **Filter & Sort** — Filter by category and sort by various criteria  
- 🎨 **Modern UI** — Clean, professional design with Tailwind CSS  

---

## 🧠 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React 18 + Vite |
| **Charts** | Chart.js + react-chartjs-2 |
| **Styling** | Tailwind CSS |
| **State Management** | React Context API + useReducer |
| **Persistence** | LocalStorage |
| **Build Tool** | Vite |

---

## 🧩 Getting Started

### 📋 Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### ⚙️ Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd expense-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 🏗️ Building for Production

```bash
npm run build
```
The built files will appear in the `dist/` directory.

### 🚀 Deployment (GitHub Pages)
```bash
npm run deploy
```

---

## 📂 Project Structure

```
src/
├── components/          # React components
│   ├── Charts/          # Chart components
│   ├── ExpenseForm.jsx  # Add/edit expense form
│   ├── ExpenseList.jsx  # Expenses list with filtering
│   ├── SummaryCards.jsx # Dashboard summary cards
│   └── BudgetSettings.jsx # Budget configuration
├── context/             # React context for state management
│   └── ExpenseContext.jsx
├── hooks/               # Custom hooks
│   └── useLocalStorage.js
├── utils/               # Utility functions
│   ├── formatters.js    # Date and currency formatting
│   └── calculations.js  # Business logic calculations
├── styles/              # Global styles
│   └── index.css
├── App.jsx              # Main application component
└── main.jsx             # Application entry point
```

---

## 🔍 Key Features Demonstrated

### 🧠 State Management
- Context API + useReducer for predictable state handling  
- Persistent local storage data  
- Optimized re-renders and modular updates  

### 📊 Data Visualization
- Interactive Pie chart (category breakdown)  
- Bar chart (monthly trends)  
- Fully responsive with Chart.js  

### 💡 User Experience
- Validation, feedback, and animations  
- Mobile-first layout and transitions  

### 🧩 Code Quality
- Modular components and hooks  
- Utility-driven business logic  
- Clean and maintainable architecture  

---

## 🎨 Customization

### 🏷️ Add New Categories
Edit in `src/context/ExpenseContext.jsx`:
```javascript
const initialCategories = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Other'
];
```

### 🪄 Styling
Customize Tailwind in `tailwind.config.js` or add custom styles in `src/styles/index.css`.

---

## 🤝 Contributing

1. Fork the repository  
2. Create a new branch (`git checkout -b feature/AmazingFeature`)  
3. Commit changes (`git commit -m 'Add AmazingFeature'`)  
4. Push to branch (`git push origin feature/AmazingFeature`)  
5. Open a Pull Request  

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 💖 Acknowledgments

- React team for the framework  
- Chart.js for data visualization  
- Tailwind CSS for the styling system  
- Vite for lightning-fast builds  

---

## 🧰 Setup Instructions (for new project)

```bash
# Create new directory
mkdir expense-tracker
cd expense-tracker

# Initialize npm project
npm init -y

# Install dependencies
npm install react react-dom chart.js react-chartjs-2
npm install -D vite @vitejs/plugin-react tailwindcss autoprefixer postcss gh-pages

# Initialize Tailwind
npx tailwindcss init -p

# Create structure
mkdir -p src/components/Charts src/context src/hooks src/utils src/styles public

# Start dev server
npm run dev
```

---

🌟 Built with passion by [Adebayo](https://github.com/Adebayo-makemoney/Adebayo-makemoney) using **React, Tailwind, and Chart.js**  
✨ Manage your money smarter with **CoinTrack**.

---

If you like my project don't forget to 🌟 it