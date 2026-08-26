# Ultra-Premium AI Engineer Portfolio | Arman K.

This is a cinematic, ultra-premium AI Engineer portfolio built with Next.js 14, Tailwind CSS 4, and Framer Motion. It features a luxury glassmorphism design, smooth scrolling, and a fully functional secure admin dashboard.

## 🚀 Features

- **Cinematic Hero Section:** Animated gradients, auto-typing effects, and floating 3D elements.
- **Bento Grid About Me:** Modern layout showcasing mission, expertise, and journey.
- **Infinite Skill Marquee:** Smooth sliding showcase of AI tools and tech stack.
- **Dynamic Projects Showcase:** Glassmorphism cards with hover reveals and filtering.
- **Secure Admin Panel:** Protected dashboard to manage projects, skills, and messages.
- **Premium Animations:** GSAP-style smooth reveals and scroll interactions.
- **Fully Responsive:** Optimized for all devices from mobile to ultra-wide.

## 🛠️ Tech Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS 4, Framer Motion, Lenis.
- **Backend:** Next.js API Routes.
- **Database:** MongoDB with Mongoose.
- **Auth:** NextAuth.js (JWT).

## 📦 Getting Started

### 1. Prerequisites
- Node.js 18+
- MongoDB Database (Atlas recommended)

### 2. Installation
```bash
# Clone the repository (or enter the directory)
cd arman-ai-portfolio

# Install dependencies
npm install
```

### 3. Environment Setup
Update `.env.local` with your MongoDB URI and NextAuth Secret.

### 4. Seed Admin User
```bash
node src/lib/seed.js
```
Default Login: `armank3001@gmail.com` / `arman@123`

### 5. Run Development Server
```bash
npm run dev
```

## 🎨 Design Customization
- **Theme Colors:** Configured in `src/app/globals.css` using Tailwind v4 `@theme`.
- **Animations:** Powered by `framer-motion` in component files.

## 📄 License
Handcrafted for Arman K.
