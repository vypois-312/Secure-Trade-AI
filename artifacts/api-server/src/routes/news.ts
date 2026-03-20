import { Router, type IRouter } from "express";

const router: IRouter = Router();

const NEWS_ARTICLES = [
  {
    id: 1, title: "NVIDIA Smashes Expectations: AI Chip Demand Drives $22.1B Revenue",
    summary: "NVIDIA reported Q4 earnings 40% above consensus estimates, driven by explosive demand for its H100 and B200 AI accelerators from hyperscalers and enterprise clients.",
    content: "Full article content...",
    category: "earnings", imageUrl: "/images/hero-bg.png",
    source: "Bloomberg Markets", sourceUrl: "#",
    relatedTickers: ["NVDA", "AMD", "INTC", "TSM"],
    sentiment: "bullish", publishedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 2, title: "Fed Signals Three Rate Cuts Possible in 2026 — Markets Rally",
    summary: "Federal Reserve Chair confirms data-dependent approach with potential for 75bps of cuts this year, sending bond yields lower and equities to new highs.",
    content: "Full article content...",
    category: "macro", imageUrl: "/images/hero-bg.png",
    source: "Reuters Financial", sourceUrl: "#",
    relatedTickers: ["SPY", "TLT", "GLD", "DXY"],
    sentiment: "bullish", publishedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 3, title: "Bitcoin Struggles at $87K Resistance — Institutional Flows Slow",
    summary: "BTC faces strong selling pressure at the $87,000 level as BlackRock and Fidelity ETF inflows decelerate for the third consecutive week.",
    content: "Full article content...",
    category: "crypto", imageUrl: "/images/hero-bg.png",
    source: "CoinDesk", sourceUrl: "#",
    relatedTickers: ["BTC", "ETH", "IBIT", "FBTC"],
    sentiment: "bearish", publishedAt: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 4, title: "Tech-Heavy ETFs See Record $4.2B Inflows — QQQ Leads the Pack",
    summary: "Technology sector ETFs attracted record weekly inflows as AI infrastructure spending drives optimism. QQQ, XLK, and SOXX among top performers.",
    content: "Full article content...",
    category: "etf", imageUrl: "/images/hero-bg.png",
    source: "ETF.com", sourceUrl: "#",
    relatedTickers: ["QQQ", "XLK", "SOXX", "SMH"],
    sentiment: "bullish", publishedAt: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    id: 5, title: "Tesla Misses Q1 Delivery Targets — Stock Falls 8% Pre-Market",
    summary: "Tesla delivered 422,000 vehicles in Q1 2026, significantly below analyst forecasts of 457,000. Increased competition from BYD and price cuts squeeze margins.",
    content: "Full article content...",
    category: "stocks", imageUrl: "/images/hero-bg.png",
    source: "Financial Times", sourceUrl: "#",
    relatedTickers: ["TSLA", "RIVN", "LCID", "BYD"],
    sentiment: "bearish", publishedAt: new Date(Date.now() - 18000000).toISOString(),
  },
  {
    id: 6, title: "CoreWeave IPO Prices at $40 — Values AI Cloud Company at $23B",
    summary: "AI cloud infrastructure company CoreWeave priced its IPO at the top of the range, reflecting robust investor appetite for AI infrastructure plays.",
    content: "Full article content...",
    category: "ipo", imageUrl: "/images/hero-bg.png",
    source: "CNBC Markets", sourceUrl: "#",
    relatedTickers: ["CRWV", "NVDA", "MSFT", "GOOGL"],
    sentiment: "bullish", publishedAt: new Date(Date.now() - 21600000).toISOString(),
  },
  {
    id: 7, title: "Apple Unveils AI-Powered iPhone 17 Series — Wall Street Bullish",
    summary: "Apple's spring event revealed the iPhone 17 lineup with on-device AI features powered by Apple Intelligence 2.0, driving upgrade cycle expectations.",
    content: "Full article content...",
    category: "stocks", imageUrl: "/images/hero-bg.png",
    source: "Bloomberg Technology", sourceUrl: "#",
    relatedTickers: ["AAPL", "TSMC", "QCOM", "AVGO"],
    sentiment: "bullish", publishedAt: new Date(Date.now() - 25200000).toISOString(),
  },
  {
    id: 8, title: "Inflation Data Eases: CPI at 2.4% — Lowest Since 2021",
    summary: "March CPI report shows inflation continuing its downward trend, with core CPI at 2.4% year-over-year, giving the Fed room to cut rates.",
    content: "Full article content...",
    category: "macro", imageUrl: "/images/hero-bg.png",
    source: "Wall Street Journal", sourceUrl: "#",
    relatedTickers: ["SPY", "IEF", "TIP", "GLD"],
    sentiment: "neutral", publishedAt: new Date(Date.now() - 28800000).toISOString(),
  },
  {
    id: 9, title: "Warren Buffett's Berkshire Cuts Apple Stake — Adds More Financials",
    summary: "Berkshire Hathaway's Q4 13-F filing reveals further reduction in AAPL position while increasing stakes in Bank of America and Citigroup.",
    content: "Full article content...",
    category: "stocks", imageUrl: "/images/hero-bg.png",
    source: "Barron's", sourceUrl: "#",
    relatedTickers: ["BRK.B", "AAPL", "BAC", "C"],
    sentiment: "neutral", publishedAt: new Date(Date.now() - 32400000).toISOString(),
  },
  {
    id: 10, title: "Bond Market Signals: 10-Year Yield Breaks Above 4.5%",
    summary: "U.S. Treasury 10-year yields breach the key 4.5% resistance level amid concerns about fiscal deficit and strong economic data delaying Fed cuts.",
    content: "Full article content...",
    category: "macro", imageUrl: "/images/hero-bg.png",
    source: "Bloomberg Rates", sourceUrl: "#",
    relatedTickers: ["TLT", "IEF", "BND", "TMF"],
    sentiment: "bearish", publishedAt: new Date(Date.now() - 36000000).toISOString(),
  },
];

router.get("/news", async (req, res) => {
  try {
    const category = req.query.category as string || "all";
    const page = Number(req.query.page) || 1;
    const limit = 10;

    let articles = category === "all"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === category);

    const total = articles.length;
    const offset = (page - 1) * limit;
    articles = articles.slice(offset, offset + limit);

    res.json({ articles, total, page });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

export default router;
