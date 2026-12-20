# DoodleKite Studio

A clean, responsive website built for **DoodleKite Studio**, a freelance graphic design studio that works with local businesses, small brands and college events.

The goal was simple: give the studio a friendly online home where visitors can see the work, understand the services and get in touch in a couple of taps.

**Live site:** https://doodlekite-studio.vercel.app/

---

## What the site does

- **Home**: a quick introduction to the studio, the services offered and a clear call to action.
- **Portfolio** (`/portfolio`): a gallery of past design work.
- **Get Started** (`/get-started`): how the process works, service pricing and ways to reach out.
- **Easy contact**: "Chat on WhatsApp" and "Send an Email" buttons, so visitors can reach the studio from any page without a form.
- **Mobile first**: designed to look good on phones, since most visitors from social media will open it there.

## Design choices

| | |
|---|---|
| **Colours** | Cream `#F8F5EF`, Terracotta `#D65C3B`, Charcoal `#24201D` |
| **Typography** | Poppins |
| **Feel** | Warm, simple and uncluttered, with the work doing the talking |

## Built with

- [Next.js](https://nextjs.org/) (React framework)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel](https://vercel.com/) for hosting

## Concepts practised in this project

This build was also a chance to revisit and sharpen some web development fundamentals:

- **Component-based UI**: breaking pages into small, reusable React components (buttons, cards, sections).
- **File-based routing**: how Next.js turns folders inside `app/` into pages like `/portfolio` and `/get-started`.
- **Utility-first styling**: building layouts with Tailwind classes instead of writing separate CSS files.
- **Responsive design**: using breakpoints so the layout adapts from phone to desktop.
- **TypeScript basics**: adding types to props and components to catch mistakes early.
- **Design tokens**: keeping brand colours and fonts consistent across the whole site.
- **Deep links**: building WhatsApp (`wa.me`) and `mailto:` links for one-tap contact.
- **Git and GitHub workflow**: committing changes, pushing to a remote repository and keeping history tidy.
- **Continuous deployment**: connecting a GitHub repo to Vercel so every push goes live automatically.

## Run it locally

You'll need [Node.js](https://nodejs.org/) (version 18 or later) installed.

```bash
# 1. Clone the repository
git clone https://github.com/pranavnair999/Doodlekite_Studio.git

# 2. Go into the project folder
cd Doodlekite_Studio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To check that a production build works:

```bash
npm run build
npm start
```

## Project structure

```
app/            Pages and layouts (Home, portfolio, get-started)
components/     Reusable UI pieces
public/         Images and static assets
```

Thanks for visiting. Feedback and suggestions are always welcome.
