# Changelog

What's new in each version of Driftpost. Each version is also a [release on GitHub](https://github.com/ba1234scx234s/driftpost/releases).

## 1.23.0 (9 December 2026)

### Added

- A guide to moving from another feed reader, with steps for Feedly, Inoreader, NetNewsWire, Reeder and more. The welcome screen links to it.

## 1.22.1 (9 December 2026)

### Changed

- A long list of hidden tags now shows only the 12 newest too, with a link to show them all.

## 1.22.0 (9 December 2026)

### Changed

- A long list of filter words now shows only the 12 newest, with a link to show them all. Newest words come first.

## 1.21.0 (4 December 2026)

### Added

- Driftpost in Chinese (Simplified and Traditional), Japanese, Korean and Hindi. Browsers set to one of these languages get it automatically.

### Changed

- Browsers set to Chinese pick Simplified or Traditional Chinese by region, for example Traditional for Taiwan and Hong Kong.
- Japanese text wraps between phrases instead of in the middle of words.

## 1.20.1 (4 December 2026)

### Added

- Driftpost in Austrian German, with a few Austrian words. Browsers set to German (Austria) get it automatically.

## 1.20.0 (4 December 2026)

### Added

- Driftpost in 19 more languages: Basque, Catalan, Czech, Danish, Dutch, Estonian, Finnish, Galician, Hungarian, Indonesian, Latvian, Norwegian Bokmål, Polish, Romanian, Serbian (Latin), Swedish, Turkish, Welsh and European Portuguese. Translations can be improved on Weblate.

### Changed

- Portuguese is now two languages: European Portuguese for Portugal, and Brazilian Portuguese for Brazil.
- Driftpost matches regional browser languages better, for example Serbian in Latin script and Norwegian.

### Fixed

- The backup reminder said "1 days ago" for a single day.

## 1.19.0 (4 December 2026)

### Added

- Driftpost in Swiss Standard German, with ss instead of ß and «» quotes. Browsers set to German (Switzerland) get it automatically.

## 1.18.0 (4 December 2026)

### Added

- Driftpost in Italian and Portuguese (Brazilian). Driftpost picks the language your browser prefers, and falls back to English. Translations can be improved on Weblate.

## 1.17.0 (4 December 2026)

### Added

- Driftpost in French and Spanish. Driftpost picks the language your browser prefers, and falls back to English. Translations can be improved on Weblate.

## 1.16.0 (4 December 2026)

### Added

- Driftpost in German. If your browser prefers German, Driftpost now shows in German; everyone else still gets English. Translations can be improved on Weblate.

## 1.15.3 (4 December 2026)

### Fixed
- Full articles from The Verge ended in a big empty space with a few stray bullets. A tiny "Follow" icon was being drawn as a large blank box, and the list it sat in had empty items. Small site icons and empty list items are now left out, along with the "Follow topics and authors" box at the end.

## 1.15.2 (4 December 2026)

### Fixed
- Some full articles, especially ABC News breaking stories, started with the author and topic as bullet points and a "Posted … updated …" line with every time shown twice. That clutter before the story is now left out (the reader already shows the source and time), and articles you've already opened are tidied too.

## 1.15.1 (4 December 2026)

### Privacy
- Cloudflare Web Analytics is switched off again, so visits are no longer counted. Driftpost has no analytics of any kind, and the security policy no longer allows Cloudflare's analytics script to load. The privacy page says so again.

## 1.15.0 (3 December 2026)

### Privacy
- Driftpost now counts visits with Cloudflare Web Analytics. It uses no cookies, doesn't fingerprint your browser and doesn't store your IP address, so visits can't be tied to you or linked together. It only gives totals such as visits per day, countries, browsers and which sites linked here. It never sees your feeds, what you read or your settings. The privacy page explains what's counted.

## 1.14.5 (2 December 2026)

### Changed
- When a site can't be followed, the reason now shows right under the address box, which gets a red outline, instead of at the bottom of the screen. It goes away as soon as you change the address, and the cursor stays in the box so you can fix it.

## 1.14.4 (2 December 2026)

### Changed
- Errors say why a site couldn't be read: it blocks feed readers like Driftpost, there's no site at that address, the page doesn't exist, the site is turning away requests, or it isn't working right now. They show when following a site, refreshing a feed or opening an article.
- Following a site from the address box shows "Couldn't follow that site" with the reason underneath.

### Fixed
- Typing a single word or other text that isn't a web address now says so, instead of showing a confusing error (403).

## 1.14.3 (2 December 2026)

### Changed
- BleepingComputer, Nintendo Life and CBC News are no longer in Discover. Their sites refuse every request from Driftpost's server, so following them always failed.

## 1.14.2 (2 December 2026)

### Fixed
- Backup and OPML files are named with your own date. Before, they used UTC's, so in Australia a morning backup was named after the day before.

## 1.14.1 (2 December 2026)

### Fixed
- Posts from The Conversation, and other feeds that hide a tracking picture in every post, no longer show an empty box as their thumbnail. Posts you already have are fixed too.

### Privacy
- Tracking pixels, the invisible pictures some feeds use to learn who read what, are removed from articles and never loaded.
- The privacy page now lists what Driftpost does to protect you.

## 1.14.0 (2 December 2026)

### Added
- The Conversation's Australian, UK and US editions are in Discover → News.

### Fixed
- Following a site whose homepage only links to a page listing its feeds, like theconversation.com/au, now finds the feed instead of saying there's none. Driftpost picks the feed closest to the address you gave.

## 1.13.0 (2 December 2026)

### Added
- Put your feeds in your own order. Drag a feed up or down in the sidebar, or on a phone or tablet, press and hold it for a moment, then drag. You can also use Move up and Move down in the feed's ⋯ menu. New feeds join at the bottom. The order is kept in backups and used for OPML exports and for the next feed at the end of a list.

## 1.12.5 (2 December 2026)

### Fixed
- Posts from feeds that group their pictures, like ABC News, show their photo in the article list again instead of the feed's icon. Posts still in the feed pick up their photo the next time it updates.

## 1.12.4 (1 December 2026)

### Changed
- The Ko-fi note under "You're all caught up" shows half as often: every 10th time instead of every 5th.

## 1.12.3 (1 December 2026)

### Fixed
- The GitHub link in Configure → About, and the fonts.google.com link when choosing a Google font, work again.

## 1.12.2 (1 December 2026)

### Changed
- Before you follow any feeds, the sidebar no longer shows All posts, Yesterday and Today, which would only lead to empty lists.

## 1.12.1 (1 December 2026)

### Changed
- The reader shows when a post was published the short way, like the list ("1 hour ago"). Hover over it for the full date and time.

### Privacy
- No part of Driftpost tells other sites which page you came from: videos, audio and links now hold this back too, not just pictures.

## 1.12.0 (1 December 2026)

### Added
- Stories posted in more than one feed you follow (like ABC's "Top Stories" and "Victoria") show once in All posts, Today and Yesterday. Each feed still lists all its own posts, and reading a story marks every copy read.

## 1.11.0 (1 December 2026)

### Changed
- Driftpost is ready to be translated: all its text now lives in one language file (`src/locales/en.json`). It shows in the first of your browser's languages it has, and in English otherwise.
- The FAQ and the privacy details moved to pages on GitHub: [FAQ](docs/FAQ.md) and [Privacy](docs/PRIVACY.md). Configure links to both.

## 1.10.0 (30 November 2026)

### New
- Delete all data, at the end of Configure → Privacy: removes your feeds, posts, read status, settings and filters from this browser after you confirm, and starts Driftpost afresh.

## 1.9.2 (30 November 2026)

### Added
- A short `llms.txt` describing Driftpost, so AI tools that look for one describe it correctly.

## 1.9.1 (30 November 2026)

### Fixed
- YouTube thumbnails in the article list no longer show black bars above and below the picture.

## 1.9.0 (30 November 2026)

### New
- YouTube channels read properly: a video shows its picture and description, with a button to watch it on YouTube, instead of "the full article couldn't be loaded". Videos you already have get their descriptions on the next refresh.

## 1.8.0 (30 November 2026)

### Changed
- Backups are much smaller: about 15 times smaller for a typical reader. The file is now gzipped (`.json.gz`), and it leaves out what can be downloaded again: full text pulled from web pages, and the article text of posts you've read and not starred. Their title, summary, link, image and read status are still kept, and opening one after a restore loads the article again.
- Restore accepts both the new `.json.gz` backups and older `.json` ones.

## 1.7.1 (30 November 2026)

### Changed
- In the reader, the date sits next to the feed name above the title, instead of the author. Some feeds put long credits in the author field.

## 1.7.0 (30 November 2026)

### New
- A Yesterday list, between All posts and Today, with just yesterday's posts. It counts from midnight to midnight in your own time zone.

## 1.6.16 (30 November 2026)

### Changed
- When you've read everything, "That was the last post" just shows a calm line, without the list name or the Back to the list button.

## 1.6.15 (30 November 2026)

### Changed
- Configure → Privacy explains that Driftpost runs on Cloudflare, which sees IP addresses like any web host and keeps overall visitor numbers. There's still no analytics script and no cookies.

## 1.6.14 (30 November 2026)

### Changed
- Configure → About links to Driftpost on GitHub.

## 1.6.13 (30 November 2026)

### New
- Configure → Backup & restore shows when you last downloaded a backup, like "Last backup: 3 days ago".

## 1.6.12 (30 November 2026)

### Changed
- The Ko-fi button no longer has an edge in dark mode.

## 1.6.11 (30 November 2026)

### Changed
- Post times show at every text size again. At XXL and XXXL they're shortened, like "2d" for 2 days ago.

## 1.6.10 (30 November 2026)

### New
- "That was the last post" also ends with a calm line when you're all caught up, or now and then the Ko-fi note instead.

### Changed
- Posts show their feed's name next to the dot in every list, including a single feed's.

## 1.6.9 (27 November 2026)

### Fixed
- Ko-fi links go to Driftpost's tip page.

## 1.6.8 (27 November 2026)

### Changed
- After you follow any Ko-fi link in Driftpost, the Ko-fi note under "You're all caught up" stays away for 180 days. Backups now remember when, so restoring one doesn't reset the 180 days.

## 1.6.7 (27 November 2026)

### Changed
- The Ko-fi button is now the dark version, with a faint edge in dark mode.

## 1.6.6 (27 November 2026)

### Changed
- The FAQ says support goes towards the domain costs.

## 1.6.5 (27 November 2026)

### Changed
- Ko-fi's own "Support me on Ko-fi" button replaces the old one. Its picture is served by Driftpost, so Ko-fi isn't contacted unless you click it.

## 1.6.4 (27 November 2026)

### Changed
- The Ko-fi note reads more easily, with its question on a line of its own.

## 1.6.3 (27 November 2026)

### New
- "You're all caught up" comes with a short calm line, like "The tide can wait." or "Breathe in. Breathe out.", a different one each time (except when the Ko-fi note shows).

### Changed
- On the welcome screen, "No algorithm" has a new icon and now says nothing is ranked, boosted, or promoted.
- The Ko-fi button is easier to spot.

## 1.6.2 (27 November 2026)

### Changed
- The welcome screen has Import OPML and Restore Driftpost backup buttons next to Discover, so you can bring your feeds over without going to Configure.
- The welcome screen uses wide screens better, with its six points in three columns, and its tagline is shorter.
- The welcome screen ends with the Acknowledgement of Country and "Made with ♥ in Melbourne, Australia."
- Configure's sections are now called Import & export feeds, Backup & restore and FAQ, and the headings match the side menu.
- The backup buttons have new icons.

## 1.6.1 (27 November 2026)

### Changed
- Feeds with nothing unread now always sit behind the "N feeds read" link in the sidebar. Tap it to see all your feeds. The Hide read feeds switch is gone from Configure.

## 1.6.0 (27 November 2026)

### New
- Configure → Reading has a Load pictures switch, on by default. Pictures in articles load from the sites that publish them, so those sites see your IP address. Turn it off to read articles without them.
- Configure → Reading shows a preview of article text below Line height.

### Changed
- The previews in Configure sit on a light tint, and Article list has a new icon.

## 1.5.0 (27 November 2026)

### New
- Three more built-in fonts: Atkinson Hyperlegible, Inter and IBM Plex Sans. They come from Driftpost itself, so Google isn't contacted. If you used Atkinson Hyperlegible from Google Fonts, you're moved to the built-in one.
- Configure → About includes an Acknowledgement of Country.

## 1.4.6 (27 November 2026)

### Changed
- At the XXL and XXXL text sizes, lists leave out when each post was published, so the feed's name has room. The article itself still shows its date.

## 1.4.5 (27 November 2026)

### Fixed
- Pop-up messages at the bottom of the screen now follow your text size, instead of always using small text.

## 1.4.4 (27 November 2026)

### New
- Selecting a word in an article to add it as a filter now works on phones and tablets too. Press and hold a word; the "Add filter" button appears under it.

## 1.4.3 (27 November 2026)

### Fixed
- On phones, Configure no longer runs off the right-hand side at larger text sizes. Rows of buttons wrap to fit the screen.

## 1.4.2 (27 November 2026)

### New
- Text size has two larger sizes, XXL and XXXL, for tablets and big screens.

## 1.4.1 (27 November 2026)

### New
- Configure → Reading has "Hide sidebar while reading". It starts on for tablets and off for wider screens; turn it on to give the list and the article the whole screen on any device.

## 1.4.0 (27 November 2026)

### New
- Configure → About links to GitHub, where you can submit an issue.

### Changed
- On tablets, opening an article tucks the sidebar into the menu, so the article list and the article share the screen. The sidebar comes back when you close the article.

## 1.3.4 (27 November 2026)

### Fixed
- On phones, Discover no longer runs off the right-hand side of the screen.

## 1.3.3 (27 November 2026)

### New
- Discover has 13 more design feeds, including Dezeen, designboom, Nielsen Norman Group, Codrops, Core77 and Typewolf.

### Changed
- Discover no longer has a YouTube section.

### Fixed
- The top bars of the sidebar, the list and the article line up again at every text size.

## 1.3.2 (27 November 2026)

### Changed
- Settings is now called Configure.
- Text size is back under Appearance, with just its four sizes. The custom size is gone; if you had set one, text goes back to the default size.

## 1.3.1 (27 November 2026)

### New
- Discover has five feeds from Australia's ABC: Top Stories and World under News, plus Business, Sport and Culture.

### Changed
- Feeds in Discover are sorted A to Z within each category (a leading "The" doesn't count).

## 1.3.0 (27 November 2026)

### New
- Settings has a new Article list section, with a preview of a post in your lists. The preview changes as you switch thumbnails, descriptions and coloured unread dots.
- Text size has a Custom option, so you can type in your own size.

### Changed
- Settings is regrouped: Appearance has the theme and font, Article list has everything about your lists, and Reading has how articles open, text size and line height.
- "Open articles" is now one switch, "Open articles in app" (on by default). Turn it off to open the article's website in a new tab.

## 1.2.1 (27 November 2026)

### Changed
- Settings → About no longer links to the GitHub issues page; the email address is the way to get in touch.
- The About text is simpler: the version number links to what's new and "open source" links to the code, replacing the two separate links.

## 1.2.0 (27 November 2026)

### New
- Questions and answers in Settings, between Privacy and About: where your feeds are kept, clearing browsing data, using more than one device, following any site, importing from another reader, how often feeds update, summaries, failed feeds, installing as an app, and whether it's really free. Also what each browser does with stored data (Safari clears it after 7 days without a visit), and how long posts are kept.

### Changed
- Read posts are removed 90 days after they were published, once their feed no longer lists them, so storage doesn't keep growing. Unread posts stay.

## 1.1.5 (27 November 2026)

### Changed
- Settings → Privacy explains that post thumbnails and article pictures load from the sites that publish them, and how to keep the list from loading them.

## 1.1.4 (27 November 2026)

### Changed
- Settings → Privacy explains that Google Fonts are loaded from Google, which sees your IP address, and that built-in fonts don't contact anyone.

## 1.1.3 (27 November 2026)

### Changed
- Security headers on every page: a content security policy that only lets Driftpost's own code run, no framing by other sites, HTTPS only, and a stricter referrer policy. Responses from Driftpost's fetch proxy can never run as a page.
- Google Fonts are only loaded once you pick one: opening Settings no longer contacts Google to preview them. A note next to the font picker explains that Google sees your IP address when you use one.

### Fixed
- Updated dependencies with known security issues (none of them reached the app in your browser).

## 1.1.2 (27 November 2026)

### Changed
- The description for search engines and shared links now says Driftpost is open source and anonymous.

## 1.1.1 (27 November 2026)

### New
- A description and preview image for search engines and shared links (Google, Facebook, LinkedIn, Slack, iMessage…), plus robots.txt and a sitemap.

## 1.1.0 (27 November 2026)

### Changed
- Each feed now refreshes on its own schedule, based on how often it posts: busy news feeds every 30 minutes, slower blogs up to every 4 hours, and feeds that have been quiet for a month twice a day. Feeds that ask for a longer wait (RSS `<ttl>`) get it. The refresh button still checks every feed straight away.
- A security.txt at driftpost.app/.well-known/security.txt says where to report security problems.
- A feed that fails to load waits longer before each new try (1, 2, 4, 8, 16 hours, then once a day) instead of every 30 minutes. Being offline doesn't count.

## 1.0.3 (27 November 2026)

### Fixed
- The Android home-screen icon is no longer oversized: the logo now sits at the same size as on iPhone.

## 1.0.2 (27 November 2026)

### Fixed
- Adding Driftpost to your home screen now gives it a proper icon on iPhone, iPad and Android (the white logo on black), and it opens full screen like an app.

## 1.0.1 (27 November 2026)

### New
- Settings → About has an email address for questions and feedback: driftpost_app@pm.me.

## 1.0.0 (27 November 2026)

Driftpost 1.0: the first stable version. Nothing new since 0.14.1; this marks the point where everything below has settled. In short, Driftpost is:

- **Private by design:** no account, no login, and nothing saved on a server. Your feeds, read status and settings live only in your browser, with backups and OPML import and export to keep them safe or take them elsewhere.
- **Free of the usual noise:** no ads, no tracking, no algorithm and no AI that learns from you. Just the posts from the sites you choose, newest first.
- **Made for reading:** full articles in a clean reader, your choice of font, text size and line height, light and dark mode, arrow keys and swipes to move between posts, and an end card that leads you to the next feed.
- **Easy to keep calm:** hide read posts and feeds, filter out topics, tags and words, and tell feeds apart by their colours and icons.
- **Quick to start:** Discover has popular feeds in 14 categories, or paste any site's address.

## 0.14.1 (27 November 2026)

### Changed
- The trash button no longer appears when you hover a feed in the sidebar, so unread counts stay put. Unfollow a feed from the ••• menu next to its name at the top of its list.

## 0.14.0 (27 November 2026)

### New
- Settings → Reading → Thumbnails: Image (the post's picture, or the feed's icon when there's none), Feed icon (the feed's icon for every post) or None. It replaces the "Show thumbnails" switch; if you'd turned that off, you get None.

### Changed
- In lists with pictures, a post without one shows its feed's icon on a tile in the feed's colour, so rows line up and feeds are easy to tell apart. Dark icons that need a light backing in dark mode get a pale tile in their own colour (light grey if they have none). Broken pictures get the tile too.

## 0.13.2 (27 November 2026)

### Changed
- Driftpost no longer fetches article pages just to find pictures for the list, to keep requests down. A post without a picture still gets one when you open it and Driftpost loads its full text anyway.

## 0.13.1 (27 November 2026)

### Changed
- Discover no longer suggests Google News searches (Reuters, AP News and Bloomberg). Feeds you already follow stay.
- Feeds followed from Discover keep Discover's name, so the two BBC News feeds are told apart ("BBC News" and "BBC News – World").

## 0.13.0 (27 November 2026)

### New
- Pictures for posts whose feed has none: as posts come into view, Driftpost looks up the article's own preview image (the one sites set for link previews), a few at a time and once per post.

### Changed
- In lists with pictures, posts without one keep an empty space where it would be, so every row lines up. Text-only feeds keep the full width.

### Fixed
- Pictures in feeds that list them without a type, like the Guardian's, now show (the largest one is used).

## 0.12.2 (27 November 2026)

### Changed
- On the end card, → (or a swipe, or the next button) opens the next feed it suggests.

### Fixed
- Long feed names on the end card: the name sits under the heading (up to two lines), and the next-feed button shortens it instead of running off the edge.
- The Ko-fi note's button now reads "Buy me an iced coffee on Ko-fi", like the link in About.

## 0.12.1 (27 November 2026)

### Changed
- Clicking or tapping the Driftpost logo goes to All posts.

## 0.12.0 (27 November 2026)

### New
- Going past the last article (→, the next button or a swipe) shows an end card instead of doing nothing. It says how many unread posts are still further up, offers the next feed with unread posts (opening its newest one), and has a way back to the list. ← returns to the last article.

### Changed
- The welcome screen adds two points: no algorithm, and no AI agents or anything that learns from you.

## 0.11.0 (27 November 2026)

### New
- Every 5th time you see "You're all caught up", a short note asks if you'd like to buy me an iced coffee on Ko-fi. After you follow the link, it doesn't ask again for 180 days.

### Changed
- The Ko-fi link in Settings → About now reads "Buy me an iced coffee on Ko-fi".

## 0.10.0 (27 November 2026)

### New
- Line height for articles in Settings → Appearance: Compact, Default, Relaxed, or Custom (any value from 1 to 3). It changes the article's text only, not titles or headings.

## 0.9.1 (27 November 2026)

### New
- Settings → About links to Driftpost's Ko-fi page, if you'd like to support it.

## 0.9.0 (27 November 2026)

### Changed
- Settings has a nav beside it (on wider screens) that jumps to each part: Appearance, Reading, Filters, Import and export, Backup, Privacy and About. It highlights the part you're reading. On phones it's still one page to scroll.
- "Import OPML" in the + menu opens Settings right at Import and export.

### New
- About says where Driftpost is made: Melbourne, Australia.

## 0.8.0 (27 November 2026)

### New
- Coloured unread dots: the dot next to an unread post takes the main colour of its feed's icon, so you can tell feeds apart at a glance. Icons without a clear colour keep the usual dot. On by default; turn it off in Settings → Reading.

## 0.7.2 (27 November 2026)

### New
- On touch screens, swipe an article right-to-left for the next one (like →), or left-to-right for the previous one (like ←).

## 0.7.1 (27 November 2026)

### Fixed
- The line under the sidebar's logo now lines up with the line under the list's title, at every text size.

### Changed
- Topics now look exactly like a feed's tags.

## 0.7.0 (27 November 2026)

### Changed
- On phones, the posts list now fills the screen. Your feeds, the + button and Settings moved into a menu (☰) that slides in from the left and closes when you pick something.

### Fixed
- Switching lists could mark the posts you were leaving as read.

## 0.6.3 (27 November 2026)

### New
- "Import OPML" under Discover when you press +. It opens Settings at Import and export.

## 0.6.2 (27 November 2026)

### Changed
- OPML import and export moved from the ••• menu next to the logo into Settings → Import and export.
- Following a site now starts from a + button next to the logo, once you follow at least one feed. It opens the address field with Discover right below it. Esc closes it.

## 0.6.1 (26 November 2026)

### New
- Report a problem or share an idea from Settings → About. It opens the issues page on GitHub.

## 0.6.0 (26 November 2026)

### New
- A backup reminder: every 30 days, Driftpost asks you to download your feeds, read status and settings in one file. "Later" asks again in a week. On by default; turn it off in Settings → Backup.

## 0.5.3 (26 November 2026)

### Changed
- Driftpost has its own address: https://driftpost.app

## 0.5.2 (26 November 2026)

### Changed
- Topics look different from a feed's own tags: topics are filled with squarer corners, tags stay round and outlined.

## 0.5.1 (26 November 2026)

### Changed
- Driftpost is now open source under the MIT licence.

## 0.5.0 (26 November 2026)

### New
- A welcome screen for new visitors: no account, no login, nothing saved on a server, and a quick way to Discover feeds.
- A new logo: a D with waves, in black and white for light and dark mode.
- Links to the source code and this changelog in Settings → About.

### Changed
- Read posts are hidden by default. You can show them again in Settings → Reading.
- Driftpost has moved to a new address.
- The server that fetches feeds now shares recently fetched feeds between readers for 10 minutes, only passes on feeds and web pages, and limits requests per visitor to stop misuse.
- Settings explains what is and isn't stored, in a new Privacy section.

### Fixed
- Buttons and menu items show the pointer cursor again.

## 0.4.0 (26 November 2026)

### New
- Discover: popular feeds in 14 categories, one click to follow.
- Hide read feeds: feeds with nothing unread tuck away behind an "N feeds read" link.
- Backup and restore: download everything (feeds, posts, read status, settings) in one file and restore it in any browser.

### Changed
- Duplicate feeds are caught even when the same feed hides behind a different address or comes from an OPML import.
- Settings switches are easier to see, and scale with the text size.

### Fixed
- Dark site icons stay visible in dark mode, and sites without a usable icon show their first letter.

## 0.3.0 (26 November 2026)

### New
- Articles open in a reader column next to the list, with the full text when the feed only gives a summary.
- ← and → step through posts; Esc closes the reader.
- Select words in an article to turn them into a filter.
- Filters by topic, worked out from a feed's tags and links, and hiding posts by tag from the article view.
- Posts are marked as read as they scroll past the top of the list.
- Choose any Google Font for reading.

## 0.2.0 (26 November 2026)

### New
- Import and export subscriptions as OPML.
- Today: just the day's posts. Mark all as read.
- Settings: theme, font, text size, thumbnails and descriptions.
- Rename or unfollow a feed from its menu.

### Changed
- Following a feed you already follow points you to it instead of adding it twice.

### Fixed
- Long feed titles are shortened so unread counts stay visible.

## 0.1.0 (25 November 2026)

### New
- Follow any site by pasting its address; Driftpost finds the feed.
- Reads RSS, Atom and JSON Feed, and keeps everything in your browser.
