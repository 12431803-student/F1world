# F1 World — React Frontend (Phase 2)

A Formula 1 fan website built with **ReactJS** as a continuation of Phase 1 (HTML/CSS/Bootstrap).

## 📸 About the Project

F1 World is a responsive, multi-page web application that covers everything about the 2026 Formula 1 season — teams, drivers, standings, and more. It was originally built as a static HTML/CSS site in Phase 1, and has now been fully migrated to a React application in Phase 2.

## 🚀 Pages

| Page | Description |
|------|-------------|
| **Home** | Hero section with F1 background image, key stats, and an about section |
| **Teams** | All 11 F1 teams with hover image effects and team colors |
| **Drivers** | All 22 drivers with hover images, nationality, and win counts |
| **Standings** | 2026 Drivers and Constructors Championship tables |
| **Contact** | Validated contact form with topic selector |

## 🛠️ Technologies Used

- **ReactJS** (v18) — Component-based UI
- **Bootstrap 5** — Responsive navbar and grid utilities
- **Custom CSS** — F1-themed dark design with gold (#ffc906) accents
- **React Hooks** — `useState` for navigation, form state, and hover effects
- **Git / GitHub** — Version control and deployment

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm

### Install & Run

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/f1world.git
cd f1world

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"

npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed top navigation bar
│   └── Footer.jsx       # Shared footer
├── pages/
│   ├── Home.jsx         # Hero + Stats + About
│   ├── Teams.jsx        # F1 Teams grid with hover effects
│   ├── Drivers.jsx      # F1 Drivers grid with hover effects
│   ├── Standings.jsx    # Championship tables
│   └── Contact.jsx      # Contact form with validation
├── App.jsx              # Main app with client-side routing
├── index.js             # React entry point
└── index.css            # Global styles
public/
├── index.html
├── pngegg.png           # F1 logo
└── *.jpg                # Team and driver images
```

## ✨ Key Features

- **Responsive design** — works on desktop, tablet, and mobile
- **Client-side navigation** — smooth page transitions via `useState`
- **Hover image effects** — team/driver cards reveal photos with team colors on hover
- **Form validation** — Contact form with real-time error messages
- **F1-accurate data** — 2026 season standings (after Round 3), all 11 teams, all 22 drivers

## 👤 Author

Ali Siblani — CSCI390 Web Programming, Spring 2025–2026
