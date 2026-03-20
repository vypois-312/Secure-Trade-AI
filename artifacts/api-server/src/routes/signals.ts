import { Router, type IRouter } from "express";

const router: IRouter = Router();

const DEMO_USER_ID = 1;

const AI_SIGNAL_ALARMS = [
  {
    id: 1, symbol: "NVDA", name: "NVIDIA Corp.", signalType: "breakout",
    condition: "volume_spike", targetValue: 890.0, currentValue: 875.39,
    indicator: "Volume OBV + RSI(14)", confidence: 94.2,
    status: "active", triggerMessage: "Unusual volume spike detected: 3.2x avg. RSI approaching overbought. Potential breakout imminent.",
    createdAt: new Date(Date.now() - 3600000).toISOString(), triggeredAt: null,
  },
  {
    id: 2, symbol: "AAPL", name: "Apple Inc.", signalType: "buy",
    condition: "rsi_oversold", targetValue: 185.0, currentValue: 189.84,
    indicator: "RSI(14) = 31.4", confidence: 87.6,
    status: "triggered", triggerMessage: "RSI crossed back above 30 from oversold territory. Historical bounce rate: 78%.",
    createdAt: new Date(Date.now() - 7200000).toISOString(), triggeredAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 3, symbol: "SPY", name: "SPDR S&P 500 ETF", signalType: "watch",
    condition: "macd_cross", targetValue: 520.0, currentValue: 518.73,
    indicator: "MACD(12,26,9)", confidence: 82.1,
    status: "active", triggerMessage: "MACD line approaching signal line crossover. Bullish momentum building.",
    createdAt: new Date(Date.now() - 1800000).toISOString(), triggeredAt: null,
  },
  {
    id: 4, symbol: "TSLA", name: "Tesla Inc.", signalType: "sell",
    condition: "rsi_overbought", targetValue: 255.0, currentValue: 248.50,
    indicator: "RSI(14) = 72.8 + Bollinger Band", confidence: 78.4,
    status: "active", triggerMessage: "RSI in overbought zone. Price touching upper Bollinger Band. Consider reducing exposure.",
    createdAt: new Date(Date.now() - 5400000).toISOString(), triggeredAt: null,
  },
  {
    id: 5, symbol: "QQQ", name: "Invesco QQQ Trust", signalType: "buy",
    condition: "pattern_detected", targetValue: 452.0, currentValue: 445.12,
    indicator: "Cup & Handle Pattern + VWAP", confidence: 91.3,
    status: "active", triggerMessage: "Cup & Handle pattern completed on daily chart. VWAP reclaim confirmed. Target: $452.",
    createdAt: new Date(Date.now() - 900000).toISOString(), triggeredAt: null,
  },
  {
    id: 6, symbol: "META", name: "Meta Platforms", signalType: "reversal",
    condition: "price_above", targetValue: 498.0, currentValue: 496.24,
    indicator: "EMA(20) Cross + MACD", confidence: 85.7,
    status: "active", triggerMessage: "Price crossing above 20-day EMA with MACD bullish divergence. Reversal signal confirmed.",
    createdAt: new Date(Date.now() - 2700000).toISOString(), triggeredAt: null,
  },
  {
    id: 7, symbol: "AMZN", name: "Amazon.com Inc.", signalType: "watch",
    condition: "price_below", targetValue: 180.0, currentValue: 182.15,
    indicator: "Support Level + Fibonacci", confidence: 72.3,
    status: "expired", triggerMessage: "Key Fibonacci 61.8% support level at $180. Watch for bounce or breakdown.",
    createdAt: new Date(Date.now() - 86400000).toISOString(), triggeredAt: null,
  },
];

const FRIT_SIGNALS = [
  {
    id: 1, brokerId: 1, brokerName: "Marcus Chen", symbol: "NVDA",
    action: "fire", entryPrice: 875.39, targetPrice: 910.00, stopLoss: 855.00,
    confidence: 92, timeframe: "swing", rationale: "Strong institutional accumulation detected. AI model shows 92% probability of breakout above $880 resistance. Semiconductor cycle peaking. Adding to existing position.",
    status: "active", returnPercent: null,
    executedAt: new Date(Date.now() - 1800000).toISOString(),
    expiresAt: new Date(Date.now() + 172800000).toISOString(),
  },
  {
    id: 2, brokerId: 3, brokerName: "David Kim", symbol: "VNQ",
    action: "hit", entryPrice: 84.20, targetPrice: 88.00, stopLoss: 82.00,
    confidence: 88, timeframe: "position", rationale: "Target HIT ✅ — REIT sector rotation confirmed. REITs outperforming on rate stability signals. Q1 earnings catalyst upcoming.",
    status: "hit_target", returnPercent: 4.52,
    executedAt: new Date(Date.now() - 259200000).toISOString(),
    expiresAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3, brokerId: 2, brokerName: "Sarah Williams", symbol: "EURUSD",
    action: "fire", entryPrice: 1.0842, targetPrice: 1.0950, stopLoss: 1.0780,
    confidence: 79, timeframe: "intraday", rationale: "ECB hawkish tone shifting. Dollar weakening post-NFP miss. Head & shoulders target pointing to 1.0950. Risk/reward 3:1.",
    status: "active", returnPercent: null,
    executedAt: new Date(Date.now() - 3600000).toISOString(),
    expiresAt: new Date(Date.now() + 43200000).toISOString(),
  },
  {
    id: 4, brokerId: 1, brokerName: "Marcus Chen", symbol: "AAPL",
    action: "hold", entryPrice: 187.50, targetPrice: 200.00, stopLoss: 183.00,
    confidence: 84, timeframe: "swing", rationale: "Position still valid. Waiting for $192 resistance break to add size. AI model still bullish. Current P&L: +$2.34 (+1.25%). Hold through earnings.",
    status: "active", returnPercent: 1.25,
    executedAt: new Date(Date.now() - 432000000).toISOString(),
    expiresAt: new Date(Date.now() + 432000000).toISOString(),
  },
  {
    id: 5, brokerId: 4, brokerName: "Elena Vasquez", symbol: "SPY",
    action: "exit", entryPrice: 510.00, targetPrice: 525.00, stopLoss: 505.00,
    confidence: 76, timeframe: "intraday", rationale: "EXIT SIGNAL 🚪 — Market exhaustion detected. VIX spiking. Taking profits at $518 (+1.57%). Do not chase. Wait for retest.",
    status: "active", returnPercent: 1.57,
    executedAt: new Date(Date.now() - 7200000).toISOString(),
    expiresAt: new Date(Date.now() + 3600000).toISOString(),
  },
  {
    id: 6, brokerId: 3, brokerName: "David Kim", symbol: "O",
    action: "fire", entryPrice: 52.18, targetPrice: 57.00, stopLoss: 50.50,
    confidence: 91, timeframe: "position", rationale: "Realty Income at strong support. 5.8% dividend yield. Monthly dividend REIT with 30-year track record. Accumulate here for long-term income.",
    status: "active", returnPercent: null,
    executedAt: new Date(Date.now() - 900000).toISOString(),
    expiresAt: new Date(Date.now() + 1296000000).toISOString(),
  },
];

let nextAlarmId = 8;

router.get("/signals/ai-alarms", async (req, res) => {
  try {
    const status = req.query.status as string || "active";

    let alarms = status === "all"
      ? AI_SIGNAL_ALARMS
      : AI_SIGNAL_ALARMS.filter((a) => a.status === status);

    const activeCount = AI_SIGNAL_ALARMS.filter((a) => a.status === "active").length;
    const triggeredToday = AI_SIGNAL_ALARMS.filter((a) => a.status === "triggered").length;

    res.json({ alarms, activeCount, triggeredToday });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch AI signal alarms" });
  }
});

router.post("/signals/ai-alarms", async (req, res) => {
  try {
    const { symbol, condition, targetValue } = req.body;
    if (!symbol || !condition || !targetValue) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newAlarm = {
      id: nextAlarmId++,
      symbol: symbol.toUpperCase(),
      name: `${symbol.toUpperCase()} Corp.`,
      signalType: "watch" as const,
      condition,
      targetValue: Number(targetValue),
      currentValue: Number(targetValue) * 0.98,
      indicator: "AI Multi-indicator Engine",
      confidence: Math.floor(Math.random() * 20) + 75,
      status: "active" as const,
      triggerMessage: `AI alarm set for ${symbol} at $${targetValue}. Monitoring for ${condition} condition.`,
      createdAt: new Date().toISOString(),
      triggeredAt: null,
    };

    AI_SIGNAL_ALARMS.unshift(newAlarm);
    res.status(201).json(newAlarm);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create alarm" });
  }
});

router.get("/signals/frit", async (req, res) => {
  try {
    const activeSignals = FRIT_SIGNALS.filter((s) => s.status === "active");
    const hitToday = FRIT_SIGNALS.filter((s) => s.status === "hit_target").length;
    const hitRateToday = FRIT_SIGNALS.length > 0 ? (hitToday / FRIT_SIGNALS.length) * 100 : 0;

    res.json({
      signals: FRIT_SIGNALS,
      totalActive: activeSignals.length,
      hitRateToday: parseFloat(hitRateToday.toFixed(1)),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch Frit signals" });
  }
});

let nextFritId = FRIT_SIGNALS.length + 1;

router.post("/signals/frit", async (req, res) => {
  try {
    const { symbol, action, entryPrice, targetPrice, stopLoss, confidence, timeframe, rationale } = req.body;

    if (!symbol || !action || !entryPrice || !targetPrice || !stopLoss || !confidence || !timeframe || !rationale) {
      return res.status(400).json({ error: "All Frit signal fields are required" });
    }

    const newSignal = {
      id: nextFritId++,
      brokerId: 1,
      brokerName: "Marcus Chen",
      symbol: symbol.toUpperCase(),
      action,
      entryPrice: Number(entryPrice),
      targetPrice: Number(targetPrice),
      stopLoss: Number(stopLoss),
      confidence: Number(confidence),
      timeframe,
      rationale,
      status: "active" as const,
      returnPercent: null,
      executedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 172800000).toISOString(),
    };

    FRIT_SIGNALS.unshift(newSignal);
    res.status(201).json(newSignal);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to execute Frit signal" });
  }
});

export default router;
