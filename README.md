# Driftpost

[![CI](https://github.com/ba1234scx234s/driftpost/actions/workflows/ci.yml/badge.svg)](https://github.com/ba1234scx234s/driftpost/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/github/license/ba1234scx234s/driftpost)](LICENSE) [![Translation status](https://hosted.weblate.org/widget/driftpost/svg-badge.svg)](https://hosted.weblate.org/engage/driftpost/) [![No tracking: yes](https://img.shields.io/badge/no%20tracking-yes-brightgreen)](docs/PRIVACY.md)

A calm feed reader for blogs and news sites, all in one list.

**No account, no login, nothing saved on a server.** Your feeds, read status and settings live only in your own browser.

Live: https://driftpost.app · [What's new](CHANGELOG.md) · [Releases](https://github.com/ba1234scx234s/driftpost/releases) · [FAQ](docs/FAQ.md) · [Privacy](docs/PRIVACY.md) · [Run your own copy](docs/SELF-HOSTING.md)

![Driftpost in light mode: feeds on the left, the post list in the middle and an article open in the reader](docs/screenshots/reader-light.png)

## Why it's different

- **Private by design.** There are no accounts. Everything is stored in your browser (IndexedDB), so nobody else, not even the server, knows what you follow or read.
- **No ads, no tracking, no algorithm.** Just the posts from the sites you choose, newest first.
- **Made for reading.** Articles open in a clean reader with the full text, your choice of font and text size, and light or dark mode.

## Features

### Start in seconds

New visitors get a short welcome that explains how Driftpost works and points them to feeds worth following. Paste any website's address (Driftpost finds its feed), pick from Discover, or import an OPML file from another reader.

![The welcome screen a new visitor sees, with the four key points and a Discover button](docs/screenshots/welcome.png)

### Discover

A hand-picked catalogue of popular feeds in 13 categories, from news and tech to science, design and comics. Following takes one click, and feeds you already follow are marked.

![The Discover page with category chips and feed cards with Follow buttons](docs/screenshots/discover.png)

### A reader that stays out of the way

- **Full articles:** when a feed only gives a summary, Driftpost fetches the article's text so you can read it in place. You can also have articles open on the original site instead.
- **Keyboard friendly:** ← and → step through posts, Esc closes the reader.
- **Light and dark:** follows your system, or pick one.

![Dark mode, with an Ars Technica article open in the reader](docs/screenshots/reader-dark.png)

### Filters for what you'd rather skip

Hide posts by topic (Sport, Politics, Business…), by words in the title, or by a feed's own tags. Click a tag on any post to hide it, or select words in an article to turn them into a filter. Hidden posts don't count as unread.

![Configure with the Sport topic hidden and two hidden title words](docs/screenshots/filters.png)

### Keeps the noise down

- **Hide read posts:** lists show only what's new. A post you open stays put until you switch lists, so the arrow keys keep working.
- **Read feeds tuck away:** feeds with nothing unread sit behind an "N feeds read" link in the sidebar. Tap it to see them all.
- **Mark as read while scrolling**, and **Today** and **Yesterday** for just one day's posts.
- **No duplicates:** the same feed is caught even when it hides behind a different address.

### Yours to keep

Because everything is in your browser, Configure → Backup & restore downloads it all in one small gzipped file: feeds, every post with its read status, settings and filters. To keep it small it leaves out article text that can be downloaded again (saved page text, and posts you've read and not starred). Restore it in any browser. Every 30 days Driftpost reminds you to make a fresh one (you can turn that off). Subscriptions also import and export as OPML, in Configure → Import & export feeds.

## How it works

Driftpost is a single-page React app served by a small Cloudflare Worker.

- **In the browser:** the app parses RSS, Atom and JSON Feed, stores everything in IndexedDB (via Dexie) and does all filtering locally.
- **On the Worker:** most sites don't let browsers read their feeds directly (CORS), so the Worker fetches feeds, article pages and site icons on the app's behalf. It stores and logs nothing about who asked. It only passes on text (feeds, web pages, JSON), shares recently fetched feeds between readers for 10 minutes, and limits requests per visitor to stop misuse.

Built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui.

## Languages

Driftpost shows in the language your browser prefers, and falls back to English. Translations are managed on [Weblate](https://hosted.weblate.org/engage/driftpost/), where anyone can improve them or start a new language.

[![Translation status by language](https://hosted.weblate.org/widget/driftpost/multi-auto.svg)](https://hosted.weblate.org/engage/driftpost/)

## Run your own copy

You can host Driftpost yourself on a free Cloudflare account. [Self-hosting guide](docs/SELF-HOSTING.md)

## Licence

[MIT](LICENSE): free to use, change and share, including commercially, as long as the copyright notice stays in.
