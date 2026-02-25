# Shalvi Saxena — Portfolio

Personal portfolio website built with **Next.js 14**, **TypeScript**, and vanilla CSS.  
Live demo: _deploy to Vercel and add your URL here_

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — intro, bio, beyond-work interests |
| `/about` | Work experience, education (with GPA), technical skills |
| `/projects` | Featured engineering projects with highlights & tech tags |
| `/blogs` | Medium articles and system design writing |
| `/contact` | Contact form + links to email, LinkedIn, GitHub, Medium, LeetCode |

---

## Tech Stack

- **Framework** — [Next.js 14](https://nextjs.org/) (App Router)
- **Language** — TypeScript
- **Styling** — Vanilla CSS (no Tailwind, no CSS-in-JS)
- **Fonts** — DM Serif Display + DM Sans via Google Fonts
- **Deployment** — [Vercel](https://vercel.com/) (recommended)

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & run locally

```bash
# 1. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout — Navbar + Footer wrapper
│   ├── globals.css         # All styles, CSS variables, utility classes
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About — experience, education, skills
│   ├── projects/
│   │   └── page.tsx        # Projects page
│   ├── blogs/
│   │   └── page.tsx        # Blogs / Medium articles
│   └── contact/
│       └── page.tsx        # Contact form + links
├── components/
│   ├── Navbar.tsx          # Sticky nav with active link + Resume button
│   └── Footer.tsx          # Footer with social links
└── public/                 # Static assets (add profile photo here)
```

---

## Customisation

### Personal info
Update your name, bio, and links in:
- `app/page.tsx` — hero text and interests
- `components/Navbar.tsx` — logo and Resume link
- `components/Footer.tsx` — social links

### Resume link
The Resume button in the navbar and home page points to:
```
https://drive.google.com/file/d/1_Wr7v8TPFghm07P0vWbL3mq4RPMx2DPq/view?usp=sharing
```
To update it, search for that URL across the project and replace it.

### Colors
All colours are CSS variables in `app/globals.css`:

```css
:root {
  --bg: #FAF8F5;           /* page background */
  --bg2: #F0ECE6;          /* secondary background */
  --text: #1A1A1A;         /* primary text */
  --text-muted: #6B6B6B;   /* secondary text */
  --accent: #2D6A4F;       /* green accent */
  --accent-light: #D8F3DC; /* light green (badges) */
  --border: #E4DED6;       /* borders */
}
```

### Adding a new blog post
In `app/blogs/page.tsx`, add an entry to the `posts` array:

```ts
{
  title: 'Your Article Title',
  subtitle: 'System Design',
  desc: 'A short description of the article.',
  tags: ['Tag1', 'Tag2'],
  date: 'Mar 2025',
  readTime: '6 min read',
  href: 'https://medium.com/@shalvi.saxena97/your-article-slug',
  pinned: false,
}
```

### Adding a new project
In `app/projects/page.tsx`, add an entry to the `projects` array:

```ts
{
  title: 'Project Name',
  category: 'Category · Type',
  year: '2025',
  description: 'What you built and why it mattered.',
  highlights: ['Key result 1', 'Key result 2'],
  tech: ['Java', 'Spring Boot'],
  link: 'https://github.com/yourrepo', // or null
}
```

---

## Deployment (Vercel)

The easiest way to deploy:

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo — Vercel auto-detects Next.js
4. Click **Deploy** — done ✅

Your site will be live at `https://your-project.vercel.app`.  
You can add a custom domain in the Vercel dashboard.

---

## Links

| Platform | URL |
|----------|-----|
| Medium | https://medium.com/@shalvi.saxena97 |
| LeetCode | https://leetcode.com/u/shalvi_saxena/ |
| Resume | https://drive.google.com/file/d/1_Wr7v8TPFghm07P0vWbL3mq4RPMx2DPq/view?usp=sharing |

---

© 2025 Shalvi Saxena
