# ⚡ PitchForge

AI-powered cold email generator. Write outreach that actually gets replies.

Built with Next.js + Claude AI (Anthropic). Deploy in under 10 minutes.

---

## Deploy in 3 steps

### Step 1 — Get your Anthropic API key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Go to **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

### Step 2 — Deploy to Vercel (free)
1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New → Project**
3. Upload this folder or push it to a GitHub repo and import it
4. In **Environment Variables**, add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from Step 1
5. Click **Deploy**

Done. Your app is live at `https://your-project.vercel.app`

### Step 3 — Add payments (optional, to make money)
1. Go to [stripe.com](https://stripe.com) and create an account
2. Create a product: **PitchForge Pro** at **$29/month**
3. Copy your payment link
4. Replace the "Upgrade $29/mo" button's `onClick` with: `window.location.href = 'YOUR_STRIPE_LINK'`

---

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Set up your API key
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Start the dev server
npm run dev

# Open http://localhost:3000
```

---

## Project structure

```
pitchforge/
├── pages/
│   ├── index.js          # Landing page + app UI
│   ├── _app.js           # App wrapper
│   └── api/
│       └── generate.js   # Claude AI API route
├── styles/
│   ├── globals.css        # Global styles + fonts
│   └── Home.module.css    # Page styles
├── .env.example           # Environment variables template
├── vercel.json            # Vercel deploy config
└── package.json
```

---

## Monetisation playbook

| Channel | Action |
|---|---|
| Stripe | Add $29/mo subscription with 5-email free tier |
| Auth | Add Clerk.dev (free tier) for user accounts + usage tracking |
| Distribution | Post on r/sales, r/entrepreneur, Product Hunt |
| Cold email | Use PitchForge itself to email sales teams |
| SEO | Blog posts: "cold email templates for [industry]" |

---

## Cost per user

- Anthropic API: ~$0.01 per email generated
- Vercel hosting: Free up to 100GB bandwidth
- At $29/mo per user: **~99% gross margin**

---

## Tech stack

- **Next.js 14** — React framework
- **Anthropic SDK** — Claude claude-opus-4-5 for email generation
- **Vercel** — Hosting (free tier works for launch)
- **CSS Modules** — Styling, no extra dependencies

---

Built with Claude AI · © 2025 PitchForge
