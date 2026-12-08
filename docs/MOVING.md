# Moving to Driftpost from another feed reader

You can bring all the sites you follow into Driftpost in a couple of minutes. It works the same way with almost every feed reader:

1. **Export an OPML file from your old reader.** OPML is the standard file feed readers use to list your subscriptions. Look for "Export", "OPML" or "Import/Export" in its settings.
2. **Open [driftpost.app](https://driftpost.app) and click Import OPML.** It's on the welcome screen, and in Configure under Import & export feeds. Choose the file you just saved.

Driftpost fetches each feed and shows the newest posts. Feeds you already follow are skipped, so importing the same file twice is safe.

## What comes along, and what doesn't

- **Comes along:** every feed in the file, with its name.
- **Doesn't come along:** read and unread status, starred or saved posts, and older posts. Driftpost starts fresh from what each feed offers today.
- **Folders:** Driftpost reads the folder names in the file but doesn't show folders yet. Your feeds appear in one list.
- **Feeds that only work inside your old reader**, such as newsletters sent to a special email address, social media or "AI feeds", aren't real RSS feeds, so they can't be moved.

## Steps for popular readers

Menus change from time to time. If a step doesn't match what you see, look for "Export" or "OPML" in the reader's settings or help pages.

### Feedly

Sign in at feedly.com in a web browser (not the phone app), then open [feedly.com/i/opml](https://feedly.com/i/opml) to download your OPML file. Only regular RSS feeds are included, not AI Feeds, Boards or Read Later.

### Inoreader

On the web, go to **Preferences → Import, Export, Backup** and use the export option to download your subscriptions as OPML.

### NewsBlur

Open the **Manage** menu (the gear at the bottom left), then **Account**, and download your OPML file.

### Feedbin

Open **Settings → Import/Export** and look for the option to export your subscriptions as OPML.

### The Old Reader

Look for **Import/Export** in your settings and export your subscriptions as OPML.

### Readwise Reader

Open the Command Palette and search for **Generate OPML export**. Or go to your account profile, find **Export account data**, and choose **Export Feeds as OPML**.

### Feeder (feeder.co)

On the web, open **Library** in the left sidebar, then the **Import & Export** tab, and choose **Export to OPML**. In the Android app, open the **Discover** tab, scroll to the bottom and tap **Export as OPML**.

### NetNewsWire

- **Mac:** in the menu bar, choose **File → Export Subscriptions…**, pick the account if you have more than one, and click **Export OPML**.
- **iPhone and iPad:** on the Feeds screen, tap the Settings button, then **Export Subscriptions**, pick the account and choose where to save the file.

### Reeder

In the current Reeder app, go to **Settings → Your Data** to export your feeds. Feeds that only work inside Reeder, such as social timelines, aren't included. In Reeder Classic, look for **Export as OPML** in the settings for your account.

### FreshRSS

Go to **Subscriptions management → Import / export**, choose to include your feed list, and export.

### Miniflux

Use the **Export** option in the web interface to download `feeds.opml`. If you run Miniflux yourself, you can also run `miniflux -export-user-feeds <username> > feeds.opml`.

### Tiny Tiny RSS

Open **Preferences**, go to the **Feeds** tab and find the **OPML** section to export your subscriptions.

### Thunderbird

Select your feed account in the folder list (often called "Blogs & Feeds"), click **Manage feed subscriptions**, select the account at the top of the list, and click **Export**.

### Vivaldi

Open the Vivaldi menu and choose **File → Export → Export Feeds**, then choose where to save the file.

## Moving between your own devices

Driftpost keeps everything in your browser, so a new device or browser starts empty. To move everything including read status and filters, use **Configure → Backup & restore** on the old device and **Restore Driftpost backup** on the new one. To move only your feeds, use **Export OPML** and **Import OPML**.

## Something not working?

If a feed fails to import, it may be offline, moved, or blocking feed readers. Try adding the site's address again later from the menu. If your reader isn't listed here or the steps are out of date, [open an issue](https://github.com/ba1234scx234s/driftpost/issues).
