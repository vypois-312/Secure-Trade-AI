import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { brokerProfilesTable, usersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

const MOCK_RANKINGS = [
  {
    rank: 1, brokerId: 3, displayName: "David Kim", firm: "JP Morgan", isVerified: true,
    totalSignals: 342, successRate: 91.2, totalReturn: 284.7, followers: 15100,
    monthlyProfit: 42800, badge: "gold", tier: "premium", changeInRank: 0,
    avatarUrl: null, specialization: ["Value Investing", "Dividends", "REITs"]
  },
  {
    rank: 2, brokerId: 1, displayName: "Marcus Chen", firm: "Goldman Sachs", isVerified: true,
    totalSignals: 518, successRate: 87.5, totalReturn: 246.3, followers: 12450,
    monthlyProfit: 38200, badge: "silver", tier: "premium", changeInRank: 2,
    avatarUrl: null, specialization: ["Technology", "ETFs", "Growth Stocks"]
  },
  {
    rank: 3, brokerId: 2, displayName: "Sarah Williams", firm: "Morgan Stanley", isVerified: true,
    totalSignals: 284, successRate: 82.3, totalReturn: 198.4, followers: 8920,
    monthlyProfit: 29500, badge: "bronze", tier: "premium", changeInRank: -1,
    avatarUrl: null, specialization: ["Forex", "Commodities", "Emerging Markets"]
  },
  {
    rank: 4, brokerId: 4, displayName: "Elena Vasquez", firm: "Citadel Securities", isVerified: true,
    totalSignals: 421, successRate: 79.8, totalReturn: 176.2, followers: 7340,
    monthlyProfit: 24100, badge: "none", tier: "premium", changeInRank: 3,
    avatarUrl: null, specialization: ["Options", "Derivatives", "Volatility"]
  },
  {
    rank: 5, brokerId: 5, displayName: "James Thornton", firm: "Blackrock", isVerified: true,
    totalSignals: 193, successRate: 77.5, totalReturn: 152.9, followers: 6180,
    monthlyProfit: 19800, badge: "none", tier: "premium", changeInRank: -2,
    avatarUrl: null, specialization: ["Fixed Income", "Macro", "Risk Management"]
  },
  {
    rank: 6, brokerId: 6, displayName: "Priya Sharma", firm: "Fidelity Investments", isVerified: true,
    totalSignals: 267, successRate: 75.3, totalReturn: 134.6, followers: 5420,
    monthlyProfit: 17200, badge: "none", tier: "premium", changeInRank: 1,
    avatarUrl: null, specialization: ["ESG Investing", "Consumer", "Healthcare"]
  },
  {
    rank: 7, brokerId: 7, displayName: "Michael Wong", firm: "Bank of America", isVerified: false,
    totalSignals: 156, successRate: 73.1, totalReturn: 119.3, followers: 4280,
    monthlyProfit: 14500, badge: "none", tier: "free", changeInRank: 4,
    avatarUrl: null, specialization: ["Tech", "Semiconductors"]
  },
  {
    rank: 8, brokerId: 8, displayName: "Anna Kowalski", firm: "Deutsche Bank", isVerified: true,
    totalSignals: 312, successRate: 71.8, totalReturn: 108.7, followers: 3890,
    monthlyProfit: 12300, badge: "none", tier: "premium", changeInRank: -1,
    avatarUrl: null, specialization: ["European Markets", "Forex", "Bonds"]
  },
  {
    rank: 9, brokerId: 9, displayName: "Carlos Mendez", firm: "HSBC Global", isVerified: true,
    totalSignals: 224, successRate: 69.4, totalReturn: 97.2, followers: 3120,
    monthlyProfit: 9800, badge: "none", tier: "free", changeInRank: 2,
    avatarUrl: null, specialization: ["Emerging Markets", "Latin America", "FX"]
  },
  {
    rank: 10, brokerId: 10, displayName: "Rebecca Liu", firm: "Vanguard", isVerified: false,
    totalSignals: 89, successRate: 67.4, totalReturn: 84.9, followers: 2450,
    monthlyProfit: 7600, badge: "none", tier: "free", changeInRank: -3,
    avatarUrl: null, specialization: ["ETFs", "Index Funds", "Passive Income"]
  },
];

const WEEKLY_RANKINGS = MOCK_RANKINGS.map((r, i) => ({
  ...r,
  rank: i + 1,
  totalSignals: Math.floor(r.totalSignals / 4),
  totalReturn: parseFloat((r.totalReturn / 4).toFixed(1)),
  monthlyProfit: Math.floor(r.monthlyProfit / 4),
  changeInRank: Math.floor(Math.random() * 5) - 2,
}));

router.get("/rankings/brokers", async (req, res) => {
  try {
    const period = (req.query.period as string) || "monthly";
    const category = (req.query.category as string) || "profit";

    let rankings = period === "weekly" ? WEEKLY_RANKINGS : MOCK_RANKINGS;

    if (category === "accuracy") {
      rankings = [...rankings].sort((a, b) => b.successRate - a.successRate).map((r, i) => ({ ...r, rank: i + 1 }));
    } else if (category === "followers") {
      rankings = [...rankings].sort((a, b) => b.followers - a.followers).map((r, i) => ({ ...r, rank: i + 1 }));
    } else if (category === "signals") {
      rankings = [...rankings].sort((a, b) => b.totalSignals - a.totalSignals).map((r, i) => ({ ...r, rank: i + 1 }));
    }

    res.json({
      rankings,
      period,
      category,
      lastUpdated: new Date().toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch rankings" });
  }
});

export default router;
