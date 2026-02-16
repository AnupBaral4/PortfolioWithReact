# 🌌 Dipesh Baral Portfolio

A cosmic-themed portfolio with animated starfield, epic intro sequence, and smooth interactions.

## 🚀 Features

- ✨ Epic intro animation (darkness → light birth → star zoom → site reveal)
- 🌌 Animated cosmic background with particle physics
- 🪐 Jupiter planet in background
- 📱 Fully responsive design
- 🎨 Smooth scroll animations
- 💼 Project showcase (2 per row)
- 📝 Blog system with markdown support
- 📧 Contact form with Supabase integration
- 🎭 Beautiful typography (Playfair Display + Outfit + Devanagari)

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn
- Supabase account with database setup

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Configure Supabase

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in your Supabase credentials in `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these in your Supabase project settings under:
**Settings → API → Project URL & anon/public key**

### 3. Add Sample Data to Supabase

Run these SQL queries in your Supabase SQL Editor to add initial content:

#### Insert Projects:
```sql
INSERT INTO products (name, slug, description, tech_tags, status, demo_url, github_url, display_order) VALUES
(
  'AI Assistant',
  'ai-assistant',
  'A complete AI content generation suite — blog writer in 10+ languages, social media post generator for X, Threads, Instagram & Facebook, product description writer, and email generator. Runs locally for complete privacy with full history.',
  ARRAY['React', 'Google AI', 'Local Server', 'Tailwind'],
  'live',
  'https://your-demo-url.com',
  'https://github.com/yourusername/ai-assistant',
  1
),
(
  'Smart HRM System',
  'smart-hrm-system',
  'Full-featured Human Resource Management — admin and employee dashboards, clock in/out, role-based access, 2FA, and AI-powered employee analytics using local Ollama. Predicts performance while keeping data private.',
  ARRAY['PHP / Laravel', 'React', 'Tailwind', 'Ollama AI', '2FA'],
  'building',
  'https://your-demo-url.com',
  'https://github.com/yourusername/hrm',
  2
);
```

#### Insert Blog Posts:
```sql
INSERT INTO posts (title, slug, excerpt, content, published, created_at) VALUES
(
  'Building Without Noise',
  'building-without-noise',
  'How I learned to focus on what matters and ignore the rest.',
  '# Building Without Noise

In a world full of distractions, building meaningful products requires intentional focus...

## Finding Clarity

The first step is understanding what truly matters...

## Eliminating Distractions

Remove everything that doesn''t serve your goal...',
  true,
  '2026-02-01'
),
(
  'Designing with AI, Intentionally',
  'designing-with-ai-intentionally',
  'AI is a tool, not a replacement for thinking.',
  '# Designing with AI, Intentionally

AI should enhance your creativity, not replace it...',
  true,
  '2026-01-15'
),
(
  'On Learning Through Building',
  'on-learning-through-building',
  'The best way to learn is to build real things.',
  '# On Learning Through Building

Theory is important, but practice is essential...',
  true,
  '2025-12-20'
),
(
  'Finding My Path in Technology',
  'finding-my-path-in-technology',
  'My journey from curiosity to craft.',
  '# Finding My Path in Technology

My journey started with curiosity...',
  true,
  '2025-11-10'
);
```

#### Update About Section:
```sql
UPDATE about SET content = 'I''m a developer based in **Jhapa, Nepal**, building full-stack, AI-integrated web applications with a focus on clarity and functionality.

My path into technology wasn''t traditional — it grew from curiosity and a desire to build things that solve real problems. Over time, that curiosity turned into discipline, and discipline into craft.

Today, I design and ship products using **Laravel, React, Tailwind, and modern AI tools**. I approach every project as a system — structured, intentional, and built to last.

I believe meaningful work isn''t defined by titles or credentials, but by the care and thought behind what you create.';
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` to see your portfolio! 🎉

## 📂 Project Structure

```
portfolio-react/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── CosmosCanvas.jsx      # Animated starfield
│   │   │   ├── Jupiter.jsx           # Planet background
│   │   │   ├── IntroSequence.jsx     # Opening animation
│   │   │   ├── Navigation.jsx        # Top nav bar
│   │   │   └── Footer.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Journal.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/
│   │       ├── FadeIn.jsx            # Scroll animation
│   │       ├── ProductCard.jsx
│   │       └── JournalEntry.jsx
│   ├── hooks/
│   │   └── useCustomHooks.js         # Custom React hooks
│   ├── pages/
│   │   ├── Home.jsx                  # Main page
│   │   ├── BlogListing.jsx           # Blog list
│   │   └── BlogPost.jsx              # Individual post
│   ├── styles/
│   │   └── globals.css               # Global styles
│   ├── utils/
│   │   └── supabase.js               # Database helpers
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .env.example
```

## 🎨 Design Details

### Color Palette:
- **Gold:** `#C9A84C` - Accent color
- **Background:** `#06060C` - Deep space black
- **Text:** `#DFDDD8` - Off-white
- **Text Mid:** `#9090A0` - Gray
- **Text Faint:** `#505064` - Dim gray

### Typography:
- **Headers:** Playfair Display (serif, elegant)
- **Body:** Outfit (sans-serif, modern)
- **Mantras:** Noto Sans Devanagari

### Animations:
- Intro sequence (3 phases, ~2.5s total)
- Particle physics with mouse repulsion
- Scroll-triggered fade-ins
- Smooth hover effects

## 🔧 Customization

### Update Your Info:

1. **Name & Social Links:** Edit values in components
2. **Projects:** Add/edit in Supabase `products` table
3. **Blog Posts:** Add/edit in Supabase `posts` table
4. **About Section:** Update in Supabase `about` table

### Change Colors:

Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --gold: #C9A84C;        /* Your accent color */
  --bg: #06060C;          /* Background */
  --text: #DFDDD8;        /* Text color */
}
```

## 📦 Build for Production

```bash
npm run build
# or
yarn build
```

Deploy the `dist` folder to:
- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

## 🐛 Troubleshooting

**Intro animation not showing?**
- Check browser console for errors
- Make sure all fonts are loaded

**Supabase not connecting?**
- Verify `.env` file has correct credentials
- Check Supabase Row Level Security policies are enabled
- Ensure tables exist in your database

**Products not showing?**
- Verify data exists in `products` table
- Check browser console for errors
- Ensure RLS policies allow public read access

## 📧 Contact

**Dipesh Baral**
- Email: anupbaral.new@gmail.com
- GitHub: [yourusername]
- Instagram: @dipeshbaral
- X: @dipeshbaral

## 📄 License

© 2026 Dipesh Baral. All rights reserved.

---

Built with intention. 🌌
