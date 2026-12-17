# DoodleKite Studio website

Next.js (App Router) + TypeScript + Tailwind CSS. Pages: **Home** (`/`, with Who We Serve, Pricing and How It Works), **Work Portfolio** (`/portfolio`) and **Get Started** (`/get-started`).

## 1. Run it on your computer
1. Install **Node.js LTS** from https://nodejs.org (version 20 or newer). Check with `node -v` in a terminal.
2. Open this folder in **VS Code** (File > Open Folder), then open the terminal (Terminal > New Terminal).
3. Run `npm install` (first time only), then `npm run dev`.
4. Open http://localhost:3000. Changes you save appear instantly. Stop the server with `Ctrl + C`.
5. Before publishing, check the production build: `npm run build` (it should finish with no errors).

## 2. Put in your details (all in `lib/config.ts`)
- `whatsappNumber`: country code + number, digits only (India example: `919876543210`).
- `email`, `url`, and the `pricing` list (replace every `₹XXX`).
- You can also set these with environment variables (see `.env.example`), which is the easiest way on Vercel.

## 3. Make the enquiry form send you emails (Formspree)
1. Create a free account at https://formspree.io and click **New Form**.
2. Copy your form ID (the part after `/f/` in the form URL).
3. Locally: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID=yourID`. Restart `npm run dev`.
4. On Vercel: add `NEXT_PUBLIC_FORMSPREE_ID` under Settings > Environment Variables, then redeploy.

Until this is set, the Submit button opens WhatsApp with the enquiry pre-filled. It never shows a fake "sent" message.

## 4. Replace images
- Logo: `public/images/logo.png`. Browser tab icon: `app/icon.png`.
- Portfolio images: `public/images/portfolio/`. Replace a file (same name) or edit `lib/portfolio.ts`. Add `width` and `height` to match your image.

## 5. Push to GitHub
1. Create a free account at https://github.com, click **New repository**, name it `doodlekite-studio`, leave it empty (no README), click Create.
2. In the VS Code terminal, run (first time only: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`):
```
git init
git add .
git commit -m "First version of DoodleKite Studio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/doodlekite-studio.git
git push -u origin main
```

## 6. Deploy on Vercel
1. Sign up at https://vercel.com using **Continue with GitHub**.
2. Click **Add New > Project**, find `doodlekite-studio`, click **Import**.
3. Leave the settings as they are (Vercel detects Next.js). Open **Environment Variables** and add the names from `.env.example`.
4. Click **Deploy**. In about a minute you get a live link like `doodlekite-studio.vercel.app`.
5. Custom domain later: Project > Settings > Domains.

## 7. Update the site later
Edit in VS Code, then:
```
git add .
git commit -m "Describe your change"
git push
```
Vercel redeploys automatically after every push.
