# React-Redux-App

A modern React application with Redux state management, featuring authentication and product management capabilities.

## Features

- 🔐 User Authentication (Login/Register)
- 📦 Product Management (CRUD operations)
- 💾 Local Storage Persistence
- 🎨 Modern UI with smooth animations
- 🔍 Product Search functionality
- ⭐ Product Rating system

## Tech Stack

- **React** - UI Library
- **Redux Toolkit** - State Management
- **React Router** - Navigation
- **Vite** - Build Tool
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/2002-Manav/React-Redux-App.git
cd React-Redux-App
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
react-redux-app/
├── src/
│   ├── app/
│   │   └── store.js          # Redux store configuration
│   ├── features/
│   │   ├── auth/
│   │   │   └── auth.js       # Authentication slice
│   │   └── products/
│   │       └── product.js    # Products slice
│   ├── components/
│   │   ├── ui/
│   │   │   └── Modal.jsx     # Reusable modal component
│   │   └── ProductForm.jsx   # Product creation/editing form
│   ├── pages/
│   │   ├── Login.jsx         # Login page
│   │   ├── Register.jsx      # Registration page
│   │   └── ProductList.jsx   # Products listing page
│   ├── services/
│   │   └── api.js            # API configuration
│   ├── App.jsx               # Main app component
│   └── main.jsx              # Entry point
├── index.html
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

MIT
