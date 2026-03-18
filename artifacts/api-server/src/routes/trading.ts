import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { tradingOrdersTable, watchlistTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

const MOCK_MARKET_DATA = [
  { symbol: "AAPL", name: "Apple Inc.", price: 189.84, change: 2.15, changePercent: 1.14, volume: 52000000, high: 191.2, low: 188.5, marketCap: "2.94T" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 378.91, change: -1.22, changePercent: -0.32, volume: 21000000, high: 380.5, low: 377.1, marketCap: "2.81T" },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 875.39, change: 22.10, changePercent: 2.59, volume: 41000000, high: 880.0, low: 868.5, marketCap: "2.16T" },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 182.15, change: 3.42, changePercent: 1.91, volume: 38000000, high: 183.9, low: 180.3, marketCap: "1.89T" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 155.72, change: -0.88, changePercent: -0.56, volume: 18000000, high: 157.1, low: 154.9, marketCap: "1.93T" },
  { symbol: "META", name: "Meta Platforms", price: 496.24, change: 8.76, changePercent: 1.80, volume: 15000000, high: 498.5, low: 492.1, marketCap: "1.26T" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.50, change: -5.30, changePercent: -2.09, volume: 89000000, high: 255.0, low: 246.1, marketCap: "792B" },
  { symbol: "SPY", name: "SPDR S&P 500 ETF", price: 518.73, change: 1.94, changePercent: 0.38, volume: 72000000, high: 520.1, low: 517.5, marketCap: "481B" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", price: 445.12, change: 3.22, changePercent: 0.73, volume: 45000000, high: 447.8, low: 444.0, marketCap: "214B" },
  { symbol: "VTI", name: "Vanguard Total Stock ETF", price: 237.85, change: 0.95, changePercent: 0.40, volume: 3200000, high: 238.5, low: 237.1, marketCap: "387B" },
];

router.get("/trading/market-data", async (req, res) => {
  try {
    const symbols = req.query.symbols as string;
    let data = MOCK_MARKET_DATA;
    if (symbols) {
      const symbolList = symbols.split(",").map((s) => s.trim().toUpperCase());
      data = MOCK_MARKET_DATA.filter((d) => symbolList.includes(d.symbol));
    }
    res.json({ data });
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch market data" });
  }
});

router.get("/trading/orders", async (req, res) => {
  try {
    const orders = await db
      .select()
      .from(tradingOrdersTable)
      .where(eq(tradingOrdersTable.userId, DEMO_USER_ID))
      .orderBy(desc(tradingOrdersTable.createdAt));

    const formattedOrders = orders.map((o) => ({
      id: o.id,
      symbol: o.symbol,
      orderType: o.orderType,
      orderMode: o.orderMode,
      quantity: Number(o.quantity),
      limitPrice: o.limitPrice ? Number(o.limitPrice) : null,
      stopLoss: Number(o.stopLoss),
      status: o.status,
      filledPrice: o.filledPrice ? Number(o.filledPrice) : null,
      totalValue: o.totalValue ? Number(o.totalValue) : null,
      brokerFirm: o.brokerFirm,
      createdAt: o.createdAt.toISOString(),
    }));

    const positions = formattedOrders
      .filter((o) => o.status === "filled" && o.orderType === "buy")
      .map((o) => {
        const marketSymbol = MOCK_MARKET_DATA.find((m) => m.symbol === o.symbol);
        const currentPrice = marketSymbol?.price ?? (o.filledPrice ?? 0) * 1.01;
        const marketValue = currentPrice * o.quantity;
        const costBasis = (o.filledPrice ?? 0) * o.quantity;
        const gainLoss = marketValue - costBasis;
        return {
          symbol: o.symbol,
          quantity: o.quantity,
          avgCost: o.filledPrice ?? 0,
          currentPrice,
          marketValue,
          gainLoss,
          gainLossPercent: costBasis > 0 ? (gainLoss / costBasis) * 100 : 0,
          stopLoss: o.stopLoss,
        };
      });

    res.json({ orders: formattedOrders, positions });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.post("/trading/orders", async (req, res) => {
  try {
    const { symbol, orderType, orderMode, quantity, limitPrice, stopLoss, brokerFirm } = req.body;

    if (!symbol || !orderType || !orderMode || !quantity || !stopLoss || !brokerFirm) {
      return res.status(400).json({ error: "Missing required fields. Stop-loss is required." });
    }

    const marketSymbol = MOCK_MARKET_DATA.find((m) => m.symbol.toUpperCase() === symbol.toUpperCase());
    const filledPrice = orderMode === "market" ? (marketSymbol?.price ?? 100) : (limitPrice ?? marketSymbol?.price ?? 100);
    const totalValue = filledPrice * Number(quantity);

    const [order] = await db
      .insert(tradingOrdersTable)
      .values({
        userId: DEMO_USER_ID,
        symbol: symbol.toUpperCase(),
        orderType,
        orderMode,
        quantity: String(quantity),
        limitPrice: limitPrice ? String(limitPrice) : null,
        stopLoss: String(stopLoss),
        status: "filled",
        filledPrice: String(filledPrice),
        totalValue: String(totalValue),
        brokerFirm,
      })
      .returning();

    res.status(201).json({
      ...order,
      quantity: Number(order.quantity),
      limitPrice: order.limitPrice ? Number(order.limitPrice) : null,
      stopLoss: Number(order.stopLoss),
      filledPrice: order.filledPrice ? Number(order.filledPrice) : null,
      totalValue: order.totalValue ? Number(order.totalValue) : null,
      createdAt: order.createdAt.toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create order" });
  }
});

router.get("/trading/watchlist", async (req, res) => {
  try {
    const watchlist = await db
      .select({ symbol: watchlistTable.symbol })
      .from(watchlistTable)
      .where(eq(watchlistTable.userId, DEMO_USER_ID));

    const watchedSymbols = watchlist.map((w) => w.symbol);
    const defaultSymbols = ["AAPL", "MSFT", "NVDA", "TSLA", "SPY"];
    const allSymbols = [...new Set([...watchedSymbols, ...defaultSymbols])];

    const symbols = allSymbols
      .map((sym) => {
        const data = MOCK_MARKET_DATA.find((m) => m.symbol === sym);
        if (!data) return null;
        return {
          symbol: data.symbol,
          name: data.name,
          price: data.price,
          change: data.change,
          changePercent: data.changePercent,
          volume: data.volume,
        };
      })
      .filter(Boolean);

    res.json({ symbols });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch watchlist" });
  }
});

export default router;
