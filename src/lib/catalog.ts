// Feeds to discover, by category. Picked from Feeder's list of popular feeds
// (feeder.co/knowledge-base/rss-content/popular-rss-feeds), leaving out status pages,
// vendor advisories and podcasts (Driftpost has no audio player).

import i18n from "../i18n";

export interface CatalogFeed {
  title: string;
  url: string;
  /** The site, for the icon. */
  site: string;
  about: string;
}

export interface CatalogCategory {
  id: string;
  label: string;
  feeds: CatalogFeed[];
}

const CATEGORIES: CatalogCategory[] = [
  {
    id: "news",
    get label() {
      return i18n.t("catalog.categories.news");
    },
    feeds: [
      { title: "BBC News", url: "https://feeds.bbci.co.uk/news/rss.xml", site: "https://www.bbc.co.uk/news", get about() { return i18n.t("catalog.feeds.news.bBCNews"); } },
      { title: "BBC News – World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", site: "https://www.bbc.co.uk/news", get about() { return i18n.t("catalog.feeds.news.bBCNewsWorld"); } },
      { title: "The Guardian – World", url: "https://www.theguardian.com/world/rss", site: "https://www.theguardian.com", get about() { return i18n.t("catalog.feeds.news.theGuardianWorld"); } },
      { title: "ABC – Top Stories", url: "https://www.abc.net.au/news/feed/10719986/rss.xml", site: "https://www.abc.net.au/news", get about() { return i18n.t("catalog.feeds.news.aBCTopStories"); } },
      { title: "ABC – World", url: "https://www.abc.net.au/news/feed/104217382/rss.xml", site: "https://www.abc.net.au/news", get about() { return i18n.t("catalog.feeds.news.aBCWorld"); } },
      { title: "The Conversation – AU", url: "https://theconversation.com/au/articles.atom", site: "https://theconversation.com/au", get about() { return i18n.t("catalog.feeds.news.theConversationAU"); } },
      { title: "The Conversation – UK", url: "https://theconversation.com/uk/articles.atom", site: "https://theconversation.com/uk", get about() { return i18n.t("catalog.feeds.news.theConversationUK"); } },
      { title: "The Conversation – US", url: "https://theconversation.com/us/articles.atom", site: "https://theconversation.com/us", get about() { return i18n.t("catalog.feeds.news.theConversationUS"); } },
      { title: "NPR News", url: "https://feeds.npr.org/1001/rss.xml", site: "https://www.npr.org", get about() { return i18n.t("catalog.feeds.news.nPRNews"); } },
      { title: "The New York Times", url: "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml", site: "https://www.nytimes.com", get about() { return i18n.t("catalog.feeds.news.theNewYorkTimes"); } },
      { title: "NYT – World", url: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml", site: "https://www.nytimes.com", get about() { return i18n.t("catalog.feeds.news.nYTWorld"); } },
      { title: "Washington Post – World", url: "https://feeds.washingtonpost.com/rss/world", site: "https://www.washingtonpost.com", get about() { return i18n.t("catalog.feeds.news.washingtonPostWorld"); } },
      { title: "Axios", url: "https://api.axios.com/feed/top/", site: "https://www.axios.com", get about() { return i18n.t("catalog.feeds.news.axios"); } },
      { title: "ProPublica", url: "https://feeds.propublica.org/propublica/main", site: "https://www.propublica.org", get about() { return i18n.t("catalog.feeds.news.proPublica"); } },
      { title: "The Atlantic", url: "https://www.theatlantic.com/feed/all/", site: "https://www.theatlantic.com", get about() { return i18n.t("catalog.feeds.news.theAtlantic"); } },
      { title: "The New Yorker", url: "https://www.newyorker.com/feed/everything", site: "https://www.newyorker.com", get about() { return i18n.t("catalog.feeds.news.theNewYorker"); } },
      { title: "Vox", url: "https://www.vox.com/rss/index.xml", site: "https://www.vox.com", get about() { return i18n.t("catalog.feeds.news.vox"); } },
      { title: "CBC News", url: "https://www.cbc.ca/webfeed/rss/rss-topstories", site: "https://www.cbc.ca", get about() { return i18n.t("catalog.feeds.news.cBCNews"); } },
      { title: "Deutsche Welle", url: "https://rss.dw.com/rdf/rss-en-all", site: "https://www.dw.com", get about() { return i18n.t("catalog.feeds.news.deutscheWelle"); } },
      { title: "Le Monde", url: "https://www.lemonde.fr/rss/une.xml", site: "https://www.lemonde.fr", get about() { return i18n.t("catalog.feeds.news.leMonde"); } },
      { title: "Times of India", url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", site: "https://timesofindia.indiatimes.com", get about() { return i18n.t("catalog.feeds.news.timesOfIndia"); } },
    ],
  },
  {
    id: "tech",
    get label() {
      return i18n.t("catalog.categories.tech");
    },
    feeds: [
      { title: "The Verge", url: "https://www.theverge.com/rss/index.xml", site: "https://www.theverge.com", get about() { return i18n.t("catalog.feeds.tech.theVerge"); } },
      { title: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index", site: "https://arstechnica.com", get about() { return i18n.t("catalog.feeds.tech.arsTechnica"); } },
      { title: "TechCrunch", url: "https://techcrunch.com/feed/", site: "https://techcrunch.com", get about() { return i18n.t("catalog.feeds.tech.techCrunch"); } },
      { title: "Wired", url: "https://www.wired.com/feed/rss", site: "https://www.wired.com", get about() { return i18n.t("catalog.feeds.tech.wired"); } },
      { title: "Techmeme", url: "https://www.techmeme.com/feed.xml", site: "https://www.techmeme.com", get about() { return i18n.t("catalog.feeds.tech.techmeme"); } },
      { title: "404 Media", url: "https://www.404media.co/rss/", site: "https://www.404media.co", get about() { return i18n.t("catalog.feeds.tech.404Media"); } },
      { title: "MIT Technology Review", url: "https://www.technologyreview.com/feed/", site: "https://www.technologyreview.com", get about() { return i18n.t("catalog.feeds.tech.mITTechnologyReview"); } },
      { title: "Daring Fireball", url: "https://daringfireball.net/feeds/main", site: "https://daringfireball.net", get about() { return i18n.t("catalog.feeds.tech.daringFireball"); } },
      { title: "Engadget", url: "https://www.engadget.com/rss.xml", site: "https://www.engadget.com", get about() { return i18n.t("catalog.feeds.tech.engadget"); } },
      { title: "9to5Mac", url: "https://9to5mac.com/feed/", site: "https://9to5mac.com", get about() { return i18n.t("catalog.feeds.tech.9to5Mac"); } },
      { title: "9to5Google", url: "https://9to5google.com/feed/", site: "https://9to5google.com", get about() { return i18n.t("catalog.feeds.tech.9to5Google"); } },
      { title: "MacRumors", url: "https://feeds.macrumors.com/MacRumors-All", site: "https://www.macrumors.com", get about() { return i18n.t("catalog.feeds.tech.macRumors"); } },
      { title: "Lifehacker", url: "https://lifehacker.com/rss", site: "https://lifehacker.com", get about() { return i18n.t("catalog.feeds.tech.lifehacker"); } },
      { title: "Hacker News", url: "https://news.ycombinator.com/rss", site: "https://news.ycombinator.com", get about() { return i18n.t("catalog.feeds.tech.hackerNews"); } },
      { title: "Slashdot", url: "https://rss.slashdot.org/Slashdot/slashdot", site: "https://slashdot.org", get about() { return i18n.t("catalog.feeds.tech.slashdot"); } },
      { title: "Product Hunt", url: "https://www.producthunt.com/feed", site: "https://www.producthunt.com", get about() { return i18n.t("catalog.feeds.tech.productHunt"); } },
    ],
  },
  {
    id: "security",
    get label() {
      return i18n.t("catalog.categories.security");
    },
    feeds: [
      { title: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", site: "https://krebsonsecurity.com", get about() { return i18n.t("catalog.feeds.security.krebsOnSecurity"); } },
      { title: "Schneier on Security", url: "https://www.schneier.com/blog/atom.xml", site: "https://www.schneier.com", get about() { return i18n.t("catalog.feeds.security.schneierOnSecurity"); } },
      { title: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/", site: "https://www.bleepingcomputer.com", get about() { return i18n.t("catalog.feeds.security.bleepingComputer"); } },
      { title: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", site: "https://thehackernews.com", get about() { return i18n.t("catalog.feeds.security.theHackerNews"); } },
      { title: "Dark Reading", url: "https://www.darkreading.com/rss.xml", site: "https://www.darkreading.com", get about() { return i18n.t("catalog.feeds.security.darkReading"); } },
    ],
  },
  {
    id: "programming",
    get label() {
      return i18n.t("catalog.categories.programming");
    },
    feeds: [
      { title: "The GitHub Blog", url: "https://github.blog/feed/", site: "https://github.blog", get about() { return i18n.t("catalog.feeds.programming.theGitHubBlog"); } },
      { title: "The Pragmatic Engineer", url: "https://blog.pragmaticengineer.com/rss/", site: "https://blog.pragmaticengineer.com", get about() { return i18n.t("catalog.feeds.programming.thePragmaticEngineer"); } },
      { title: "Martin Fowler", url: "https://martinfowler.com/feed.atom", site: "https://martinfowler.com", get about() { return i18n.t("catalog.feeds.programming.martinFowler"); } },
      { title: "Simon Willison", url: "https://simonwillison.net/atom/everything/", site: "https://simonwillison.net", get about() { return i18n.t("catalog.feeds.programming.simonWillison"); } },
      { title: "Coding Horror", url: "https://feeds.feedburner.com/codinghorror", site: "https://blog.codinghorror.com", get about() { return i18n.t("catalog.feeds.programming.codingHorror"); } },
      { title: "Smashing Magazine", url: "https://www.smashingmagazine.com/feed/", site: "https://www.smashingmagazine.com", get about() { return i18n.t("catalog.feeds.programming.smashingMagazine"); } },
      { title: "CSS-Tricks", url: "https://css-tricks.com/feed/", site: "https://css-tricks.com", get about() { return i18n.t("catalog.feeds.programming.cSSTricks"); } },
      { title: "Real Python", url: "https://realpython.com/atom.xml", site: "https://realpython.com", get about() { return i18n.t("catalog.feeds.programming.realPython"); } },
      { title: "DEV Community", url: "https://dev.to/feed", site: "https://dev.to", get about() { return i18n.t("catalog.feeds.programming.dEVCommunity"); } },
      { title: "The Cloudflare Blog", url: "https://blog.cloudflare.com/rss/", site: "https://blog.cloudflare.com", get about() { return i18n.t("catalog.feeds.programming.theCloudflareBlog"); } },
      { title: "Kubernetes", url: "https://kubernetes.io/feed.xml", site: "https://kubernetes.io", get about() { return i18n.t("catalog.feeds.programming.kubernetes"); } },
    ],
  },
  {
    id: "ai",
    get label() {
      return i18n.t("catalog.categories.ai");
    },
    feeds: [
      { title: "OpenAI News", url: "https://openai.com/news/rss.xml", site: "https://openai.com", get about() { return i18n.t("catalog.feeds.ai.openAINews"); } },
      { title: "Google DeepMind", url: "https://deepmind.google/blog/rss.xml", site: "https://deepmind.google", get about() { return i18n.t("catalog.feeds.ai.googleDeepMind"); } },
      { title: "Hugging Face Blog", url: "https://huggingface.co/blog/feed.xml", site: "https://huggingface.co", get about() { return i18n.t("catalog.feeds.ai.huggingFaceBlog"); } },
      { title: "One Useful Thing", url: "https://www.oneusefulthing.org/feed", site: "https://www.oneusefulthing.org", get about() { return i18n.t("catalog.feeds.ai.oneUsefulThing"); } },
      { title: "Import AI", url: "https://importai.substack.com/feed", site: "https://importai.substack.com", get about() { return i18n.t("catalog.feeds.ai.importAI"); } },
    ],
  },
  {
    id: "science",
    get label() {
      return i18n.t("catalog.categories.science");
    },
    feeds: [
      { title: "NASA", url: "https://www.nasa.gov/rss/dyn/breaking_news.rss", site: "https://www.nasa.gov", get about() { return i18n.t("catalog.feeds.science.nASA"); } },
      { title: "Nature", url: "https://www.nature.com/nature.rss", site: "https://www.nature.com", get about() { return i18n.t("catalog.feeds.science.nature"); } },
      { title: "Scientific American", url: "https://www.scientificamerican.com/platform/syndication/rss/", site: "https://www.scientificamerican.com", get about() { return i18n.t("catalog.feeds.science.scientificAmerican"); } },
      { title: "ScienceDaily", url: "https://www.sciencedaily.com/rss/all.xml", site: "https://www.sciencedaily.com", get about() { return i18n.t("catalog.feeds.science.scienceDaily"); } },
      { title: "New Scientist", url: "https://www.newscientist.com/feed/", site: "https://www.newscientist.com", get about() { return i18n.t("catalog.feeds.science.newScientist"); } },
      { title: "Science News", url: "https://www.sciencenews.org/feed", site: "https://www.sciencenews.org", get about() { return i18n.t("catalog.feeds.science.scienceNews"); } },
      { title: "Phys.org", url: "https://phys.org/rss-feed/", site: "https://phys.org", get about() { return i18n.t("catalog.feeds.science.physOrg"); } },
      { title: "Nautilus", url: "https://nautil.us/feed", site: "https://nautil.us", get about() { return i18n.t("catalog.feeds.science.nautilus"); } },
      { title: "Pew Research Center", url: "https://www.pewresearch.org/feed/", site: "https://www.pewresearch.org", get about() { return i18n.t("catalog.feeds.science.pewResearchCenter"); } },
    ],
  },
  {
    id: "business",
    get label() {
      return i18n.t("catalog.categories.business");
    },
    feeds: [
      { title: "WSJ – Markets", url: "https://feeds.content.dowjones.io/public/rss/RSSMarketsMain", site: "https://www.wsj.com", get about() { return i18n.t("catalog.feeds.business.wSJMarkets"); } },
      { title: "The Economist – World this week", url: "https://www.economist.com/rss/the_world_this_week_rss.xml", site: "https://www.economist.com", get about() { return i18n.t("catalog.feeds.business.theEconomistWorldThisWeek"); } },
      { title: "The Economist – Finance", url: "https://www.economist.com/finance-and-economics/rss.xml", site: "https://www.economist.com", get about() { return i18n.t("catalog.feeds.business.theEconomistFinance"); } },
      { title: "Financial Times", url: "https://www.ft.com/?format=rss", site: "https://www.ft.com", get about() { return i18n.t("catalog.feeds.business.financialTimes"); } },
      { title: "CNBC", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", site: "https://www.cnbc.com", get about() { return i18n.t("catalog.feeds.business.cNBC"); } },
      { title: "Fast Company", url: "https://www.fastcompany.com/latest/rss?truncated=true", site: "https://www.fastcompany.com", get about() { return i18n.t("catalog.feeds.business.fastCompany"); } },
      { title: "Fortune", url: "https://fortune.com/feed/", site: "https://fortune.com", get about() { return i18n.t("catalog.feeds.business.fortune"); } },
      { title: "Seth's Blog", url: "https://seths.blog/feed/", site: "https://seths.blog", get about() { return i18n.t("catalog.feeds.business.sethSBlog"); } },
      { title: "ABC – Business", url: "https://www.abc.net.au/news/feed/104217374/rss.xml", site: "https://www.abc.net.au/news", get about() { return i18n.t("catalog.feeds.business.aBCBusiness"); } },
    ],
  },
  {
    id: "sport",
    get label() {
      return i18n.t("catalog.categories.sport");
    },
    feeds: [
      { title: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/rss.xml", site: "https://www.bbc.co.uk/sport", get about() { return i18n.t("catalog.feeds.sport.bBCSport"); } },
      { title: "The Guardian – Football", url: "https://www.theguardian.com/football/rss", site: "https://www.theguardian.com", get about() { return i18n.t("catalog.feeds.sport.theGuardianFootball"); } },
      { title: "The Athletic", url: "https://www.nytimes.com/athletic/rss/news/", site: "https://www.nytimes.com/athletic", get about() { return i18n.t("catalog.feeds.sport.theAthletic"); } },
      { title: "Formula 1", url: "https://www.formula1.com/en/latest/all.xml", site: "https://www.formula1.com", get about() { return i18n.t("catalog.feeds.sport.formula1"); } },
      { title: "Yahoo Sports", url: "https://sports.yahoo.com/rss/", site: "https://sports.yahoo.com", get about() { return i18n.t("catalog.feeds.sport.yahooSports"); } },
      { title: "ABC – Sport", url: "https://www.abc.net.au/news/feed/103728570/rss.xml", site: "https://www.abc.net.au/news", get about() { return i18n.t("catalog.feeds.sport.aBCSport"); } },
    ],
  },
  {
    id: "gaming",
    get label() {
      return i18n.t("catalog.categories.gaming");
    },
    feeds: [
      { title: "Polygon", url: "https://www.polygon.com/rss/index.xml", site: "https://www.polygon.com", get about() { return i18n.t("catalog.feeds.gaming.polygon"); } },
      { title: "PC Gamer", url: "https://www.pcgamer.com/rss/", site: "https://www.pcgamer.com", get about() { return i18n.t("catalog.feeds.gaming.pCGamer"); } },
      { title: "IGN", url: "https://www.ign.com/rss/articles/feed", site: "https://www.ign.com", get about() { return i18n.t("catalog.feeds.gaming.iGN"); } },
      { title: "Rock Paper Shotgun", url: "https://www.rockpapershotgun.com/feed", site: "https://www.rockpapershotgun.com", get about() { return i18n.t("catalog.feeds.gaming.rockPaperShotgun"); } },
      { title: "Eurogamer", url: "https://www.eurogamer.net/feed", site: "https://www.eurogamer.net", get about() { return i18n.t("catalog.feeds.gaming.eurogamer"); } },
      { title: "Nintendo Life", url: "https://www.nintendolife.com/feeds/latest", site: "https://www.nintendolife.com", get about() { return i18n.t("catalog.feeds.gaming.nintendoLife"); } },
    ],
  },
  {
    id: "design",
    get label() {
      return i18n.t("catalog.categories.design");
    },
    feeds: [
      { title: "Design Milk", url: "https://design-milk.com/feed/", site: "https://design-milk.com", get about() { return i18n.t("catalog.feeds.design.designMilk"); } },
      { title: "Colossal", url: "https://www.thisiscolossal.com/feed/", site: "https://www.thisiscolossal.com", get about() { return i18n.t("catalog.feeds.design.colossal"); } },
      { title: "It's Nice That", url: "https://feeds2.feedburner.com/itsnicethat/SlXC", site: "https://www.itsnicethat.com", get about() { return i18n.t("catalog.feeds.design.itSNiceThat"); } },
      { title: "UX Collective", url: "https://uxdesign.cc/feed", site: "https://uxdesign.cc", get about() { return i18n.t("catalog.feeds.design.uXCollective"); } },
      { title: "Dezeen", url: "https://www.dezeen.com/feed/", site: "https://www.dezeen.com", get about() { return i18n.t("catalog.feeds.design.dezeen"); } },
      { title: "designboom", url: "https://www.designboom.com/feed/", site: "https://www.designboom.com", get about() { return i18n.t("catalog.feeds.design.designboom"); } },
      { title: "Creative Bloq", url: "https://www.creativebloq.com/feed", site: "https://www.creativebloq.com", get about() { return i18n.t("catalog.feeds.design.creativeBloq"); } },
      { title: "Creative Boom", url: "https://www.creativeboom.com/feed/", site: "https://www.creativeboom.com", get about() { return i18n.t("catalog.feeds.design.creativeBoom"); } },
      { title: "Nielsen Norman Group", url: "https://www.nngroup.com/feed/rss/", site: "https://www.nngroup.com", get about() { return i18n.t("catalog.feeds.design.nielsenNormanGroup"); } },
      { title: "Sidebar", url: "https://sidebar.io/feed.xml", site: "https://sidebar.io", get about() { return i18n.t("catalog.feeds.design.sidebar"); } },
      { title: "Codrops", url: "https://tympanus.net/codrops/feed/", site: "https://tympanus.net/codrops", get about() { return i18n.t("catalog.feeds.design.codrops"); } },
      { title: "Core77", url: "https://www.core77.com/blog/rss.xml", site: "https://www.core77.com", get about() { return i18n.t("catalog.feeds.design.core77"); } },
      { title: "Abduzeedo", url: "https://abduzeedo.com/rss.xml", site: "https://abduzeedo.com", get about() { return i18n.t("catalog.feeds.design.abduzeedo"); } },
      { title: "Yanko Design", url: "https://www.yankodesign.com/feed/", site: "https://www.yankodesign.com", get about() { return i18n.t("catalog.feeds.design.yankoDesign"); } },
      { title: "PRINT", url: "https://www.printmag.com/feed/", site: "https://www.printmag.com", get about() { return i18n.t("catalog.feeds.design.pRINT"); } },
      { title: "Typewolf", url: "https://www.typewolf.com/feed", site: "https://www.typewolf.com", get about() { return i18n.t("catalog.feeds.design.typewolf"); } },
      { title: "A List Apart", url: "https://alistapart.com/main/feed/", site: "https://alistapart.com", get about() { return i18n.t("catalog.feeds.design.aListApart"); } },
    ],
  },
  {
    id: "culture",
    get label() {
      return i18n.t("catalog.categories.culture");
    },
    feeds: [
      { title: "Atlas Obscura", url: "https://www.atlasobscura.com/feeds/latest", site: "https://www.atlasobscura.com", get about() { return i18n.t("catalog.feeds.culture.atlasObscura"); } },
      { title: "Open Culture", url: "https://www.openculture.com/feed", site: "https://www.openculture.com", get about() { return i18n.t("catalog.feeds.culture.openCulture"); } },
      { title: "Variety", url: "https://variety.com/feed/", site: "https://variety.com", get about() { return i18n.t("catalog.feeds.culture.variety"); } },
      { title: "Pitchfork", url: "https://pitchfork.com/feed/feed-news/rss", site: "https://pitchfork.com", get about() { return i18n.t("catalog.feeds.culture.pitchfork"); } },
      { title: "ABC – Culture", url: "https://www.abc.net.au/news/feed/103728568/rss.xml", site: "https://www.abc.net.au/news", get about() { return i18n.t("catalog.feeds.culture.aBCCulture"); } },
    ],
  },
  {
    id: "food",
    get label() {
      return i18n.t("catalog.categories.food");
    },
    feeds: [
      { title: "Bon Appétit", url: "https://www.bonappetit.com/feed/rss", site: "https://www.bonappetit.com", get about() { return i18n.t("catalog.feeds.food.bonAppTit"); } },
      { title: "Smitten Kitchen", url: "https://smittenkitchen.com/feed/", site: "https://smittenkitchen.com", get about() { return i18n.t("catalog.feeds.food.smittenKitchen"); } },
      { title: "Budget Bytes", url: "https://www.budgetbytes.com/feed/", site: "https://www.budgetbytes.com", get about() { return i18n.t("catalog.feeds.food.budgetBytes"); } },
      { title: "Minimalist Baker", url: "https://minimalistbaker.com/feed/", site: "https://minimalistbaker.com", get about() { return i18n.t("catalog.feeds.food.minimalistBaker"); } },
    ],
  },
  {
    id: "comics",
    get label() {
      return i18n.t("catalog.categories.comics");
    },
    feeds: [
      { title: "xkcd", url: "https://xkcd.com/rss.xml", site: "https://xkcd.com", get about() { return i18n.t("catalog.feeds.comics.xkcd"); } },
      { title: "SMBC", url: "https://www.smbc-comics.com/comic/rss", site: "https://www.smbc-comics.com", get about() { return i18n.t("catalog.feeds.comics.sMBC"); } },
      { title: "Poorly Drawn Lines", url: "https://poorlydrawnlines.com/feed/", site: "https://poorlydrawnlines.com", get about() { return i18n.t("catalog.feeds.comics.poorlyDrawnLines"); } },
      { title: "Existential Comics", url: "https://existentialcomics.com/rss.xml", site: "https://existentialcomics.com", get about() { return i18n.t("catalog.feeds.comics.existentialComics"); } },
      { title: "Penny Arcade", url: "https://www.penny-arcade.com/feed", site: "https://www.penny-arcade.com", get about() { return i18n.t("catalog.feeds.comics.pennyArcade"); } },
      { title: "Gunnerkrigg Court", url: "https://www.gunnerkrigg.com/rss.xml", site: "https://www.gunnerkrigg.com", get about() { return i18n.t("catalog.feeds.comics.gunnerkriggCourt"); } },
      { title: "Order of the Stick", url: "https://www.giantitp.com/comics/oots.rss", site: "https://www.giantitp.com", get about() { return i18n.t("catalog.feeds.comics.orderOfTheStick"); } },
    ],
  },
];

/** Sorts a title the way a library would: a leading "The" doesn't count. */
const sortKey = (title: string) => title.replace(/^the\s+/i, "");

/** The categories in their own order, each with its feeds from A to Z. */
export const CATALOG: CatalogCategory[] = CATEGORIES.map((c) => ({
  id: c.id,
  // A getter, so the label follows the language (spreading would freeze it).
  get label() {
    return c.label;
  },
  feeds: [...c.feeds].sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title), "en", { sensitivity: "base" })),
}));
