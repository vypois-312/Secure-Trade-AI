import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { brokerProfilesTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

router.get("/brokers/dashboard", async (req, res) => {
  try {
    const performanceChart = [];
    const now = new Date();
    let baseValue = 100;
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      baseValue = baseValue + (Math.random() - 0.35) * 3;
      performanceChart.push({
        date: date.toISOString().split("T")[0],
        value: parseFloat(baseValue.toFixed(2)),
        volume: Math.floor(Math.random() * 5000000) + 1000000,
      });
    }

    const recentSignals = [
      {
        id: 1, brokerId: 1, brokerName: "Marcus Chen", symbol: "NVDA",
        action: "fire", entryPrice: 875.39, targetPrice: 910.00, stopLoss: 855.00,
        confidence: 92, timeframe: "swing", rationale: "Strong institutional accumulation detected. AI model shows 92% probability of breakout.",
        status: "active", returnPercent: null,
        executedAt: new Date(Date.now() - 1800000).toISOString(),
        expiresAt: new Date(Date.now() + 172800000).toISOString(),
      },
      {
        id: 2, brokerId: 1, brokerName: "Marcus Chen", symbol: "AAPL",
        action: "hold", entryPrice: 187.50, targetPrice: 200.00, stopLoss: 183.00,
        confidence: 84, timeframe: "swing", rationale: "Waiting for resistance break to add size.",
        status: "active", returnPercent: 1.25,
        executedAt: new Date(Date.now() - 432000000).toISOString(),
        expiresAt: new Date(Date.now() + 432000000).toISOString(),
      },
    ];

    res.json({
      totalSignals: 518,
      activeSignals: 12,
      successRate: 87.5,
      totalFollowers: 12450,
      monthlyRevenue: 38200,
      offsetAccumulated: 7640,
      recentSignals,
      performanceChart,
      rankPosition: 2,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch broker dashboard" });
  }
});

export default router;
