# AI KI DUNIYA

**One World. All AI. Infinite Possibilities.**

AI KI DUNIYA is a world-class, ultra-premium AI discovery platform where users can find almost every popular AI tool from around the world in one place.

## 🌟 Features

- **Smart Task-Based Search** — Search AI tools by name, category, or task/work (e.g. "Photo Editing", "Remove Background", "Create Website")
- **AI Directory** — 14+ categories with verified official URLs, logos, features, pricing, and use cases
- **AI Tool Details Pages** — Dedicated page for every AI tool
- **AI Comparison System** — Compare two or more AI tools side by side
- **AI Assistant Chatbox** — Floating AI discovery guide (directory-powered demo mode)
- **Advanced Filters** — Category, free/paid/freemium, popular, recently added, trending, beginner-friendly
- **Favorites & User Accounts** — Register, login, save favorites, search history, recently viewed
- **Admin Dashboard** — Secure panel to add/edit/delete AI tools, categories, manage users
- **Premium Luxury UI/UX** — Deep Obsidian Black, Midnight Navy, Royal Purple, Electric Blue, Champagne Gold accents, glassmorphism, smooth animations
- **Fully Responsive** — Desktop, tablet, and mobile

## 🛠️ Tech Stack

**Frontend:** React.js, Tailwind CSS, Vite, JavaScript  
**Backend:** Node.js, Express.js, REST API  
**Database:** SQLite (initial) / PostgreSQL (production)  
**Auth:** JWT-based secure authentication

## 📁 Project Structure

```
AI KI DUNIIYA/
├── README.md
├── .env.example
├── server/                 # Node.js + Express backend
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── database/
│   └── seeds/
└── client/                 # React + Tailwind frontend
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── components/
        ├── pages/
        ├── context/
        ├── hooks/
        ├── data/
        ├── utils/
        └── assets/
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### 1. Clone / Open the project

```bash
cd "C:\Users\meetk\OneDrive\Desktop\AI KI DUNIIYA"
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your configuration
npm run seed        # Seed the database with AI tools
npm run dev         # Start the backend (http://localhost:5000)
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev         # Start the frontend (http://localhost:5173)
```

### 4. Access the Platform

Open your browser and go to: **http://localhost:5173**

## 🔐 Environment Variables

Create a `.env` file in the `server/` directory based on `.env.example`:

```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

Never commit your `.env` file. API keys must never be exposed in frontend code.

## 🧪 Testing

Test every button, search feature, category, navigation link, and external AI URL. All external links open in a new tab using verified official URLs.

## 📋 Development Phases

1. Premium design system and homepage
2. AI categories and directory
3. Task-based smart search
4. Individual AI details pages
5. AI Assistant chatbox
6. AI comparison system
7. Favorites and user accounts
8. Admin dashboard
9. Database and backend integration
10. Testing, optimization and bug fixing

## ⚠️ Important Notes

- This is an **AI directory and discovery platform**, not a clone of ChatGPT or Gemini.
- The AI Assistant uses a directory-powered demo mode when real AI API credentials are unavailable. It is clearly labeled and never pretends to be a real AI response.
- All official websites, features, and pricing are verified. No invented data.
- Visitors can browse AI tools without creating an account.

## 📄 License

MIT