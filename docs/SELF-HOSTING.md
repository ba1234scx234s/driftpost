# Run your own copy

Driftpost is a static web app plus one small Cloudflare Worker that fetches feeds for it. You can run your own copy on a free Cloudflare account in about 10 minutes. Everyone who uses your copy still keeps their feeds and reading in their own browser: your copy stores nothing about them either.

## What you need

- A free [Cloudflare account](https://dash.cloudflare.com/sign-up)
- [Node.js](https://nodejs.org) 24 (the version in `.nvmrc`) and Git
- Optional: your own domain on Cloudflare. Without one, your copy runs at `https://driftpost.<your-subdomain>.workers.dev`.

## 1. Get the code

```bash
git clone https://github.com/ba1234scx234s/driftpost.git
cd driftpost
npm install
```

## 2. Point it at your Cloudflare account

Open `wrangler.jsonc` and change three things:

1. **Delete the `account_id` line.** Wrangler then uses the account you sign in with.
2. **Replace the `routes` line**, which points at driftpost.app:
   - with your own domain (it has to be on your Cloudflare account): `"routes": [{ "pattern": "reader.example.com", "custom_domain": true }]`
   - or, to use a free workers.dev address, delete `routes` and change `"workers_dev": false` to `"workers_dev": true`.
3. Optional: change `"name": "driftpost"` if you want a different Worker name. It's also part of the workers.dev address.

Leave the rest as it is. The `ratelimits` stop anyone from using your Worker to hammer other sites, and `"observability": { "enabled": false }` keeps Cloudflare from logging requests.

## 3. Sign in and deploy

```bash
npm run cf-login
npm run deploy
```

`cf-login` opens your browser to sign in to Cloudflare. `deploy` builds the app and uploads it, then prints your copy's address. To update later, `git pull`, then `npm install` and `npm run deploy` again.

`npm run deploy` keeps Wrangler's sign-in in `~/.config/driftpost-cf`, apart from any other Cloudflare account you use. If you'd rather use your normal Wrangler sign-in, run `npm run build && npx wrangler deploy` instead.

## 4. Make it yours

These files mention driftpost.app or its contact address. They don't stop your copy from working, but it's tidier to update them:

- `index.html`: the canonical link and the `og:` and `twitter:` preview tags
- `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt`
- `public/.well-known/security.txt`: put your own contact address here, so security reports reach you

## Run it on your computer

```bash
npm run dev
```

This starts the app and the Worker together at http://localhost:5173, with no Cloudflare account needed.

## Good to know

- **Free plan limits:** Cloudflare's free plan allows 100,000 Worker requests a day, which is plenty for yourself, family or a small group.
- **Privacy:** your copy behaves like driftpost.app: no accounts, no analytics and no logs. If you add anything that changes that, update `docs/PRIVACY.md`, which the app links to from Configure.
- **Licence:** Driftpost is [MIT-licensed](../LICENSE). Keep the copyright notice in, and you're free to change it however you like.
