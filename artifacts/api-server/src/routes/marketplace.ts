import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { recommendationsTable, investmentsTable, usersTable, transactionsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

router.get("/marketplace/recommendations", async (req, res) => {
  try {
    const type = req.query.type as string;
    let query = db.select().from(recommendationsTable);
    const recs = await (type && type !== "all"
      ? db.select().from(recommendationsTable).where(eq(recommendationsTable.type, type as "stock" | "etf"))
      : db.select().from(recommendationsTable));

    const result = recs.map((r) => ({
      id: r.id,
      type: r.type,
      hiddenCode: r.hiddenCode,
      description: r.description,
      expectedReturn: Number(r.expectedReturn),
      riskLevel: r.riskLevel,
      insuranceFeePercent: Number(r.insuranceFeePercent),
      minInvestment: Number(r.minInvestment),
      maxInvestment: Number(r.maxInvestment),
      tradeDate: r.tradeDate.toISOString(),
      isGuaranteed: r.isGuaranteed,
      aiConfidenceScore: Number(r.aiConfidenceScore),
      chartData: r.chartData as any[],
      sourceFirms: r.sourceFirms as string[],
      status: r.status,
    }));

    res.json({ recommendations: result });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

router.post("/marketplace/invest", async (req, res) => {
  try {
    const { recommendationId, amount, payInsuranceFee } = req.body;
    if (!recommendationId || !amount) {
      return res.status(400).json({ error: "recommendationId and amount required" });
    }

    const [rec] = await db
      .select()
      .from(recommendationsTable)
      .where(eq(recommendationsTable.id, recommendationId));

    if (!rec) return res.status(404).json({ error: "Recommendation not found" });

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    const balance = Number(user?.walletBalance ?? 0);

    const insuranceFee = payInsuranceFee ? amount * (Number(rec.insuranceFeePercent) / 100) : 0;
    const totalDeducted = amount + insuranceFee;

    if (balance < totalDeducted) {
      return res.status(400).json({ error: "Insufficient balance" });
    }

    const newBalance = balance - totalDeducted;

    await db
      .update(usersTable)
      .set({ walletBalance: String(newBalance) })
      .where(eq(usersTable.id, DEMO_USER_ID));

    const [investment] = await db
      .insert(investmentsTable)
      .values({
        userId: DEMO_USER_ID,
        recommendationId,
        amount: String(amount),
        insuranceFee: String(insuranceFee),
        currentValue: String(amount * 1.02),
        status: "active",
      })
      .returning();

    await db.insert(transactionsTable).values({
      userId: DEMO_USER_ID,
      type: "investment",
      amount: String(amount),
      description: `Investment in ${rec.hiddenCode}`,
      status: "completed",
    });

    if (insuranceFee > 0) {
      await db.insert(transactionsTable).values({
        userId: DEMO_USER_ID,
        type: "insurance_fee",
        amount: String(insuranceFee),
        description: `Insurance fee for ${rec.hiddenCode}`,
        status: "completed",
      });
    }

    res.json({
      success: true,
      investmentId: investment.id,
      amount,
      insuranceFee,
      totalDeducted,
      newBalance,
      message: "Investment placed successfully. Your capital is insured.",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to invest" });
  }
});

router.get("/marketplace/investments", async (req, res) => {
  try {
    const investments = await db
      .select()
      .from(investmentsTable)
      .where(eq(investmentsTable.userId, DEMO_USER_ID));

    const enriched = await Promise.all(
      investments.map(async (inv) => {
        const [rec] = await db
          .select({ hiddenCode: recommendationsTable.hiddenCode, description: recommendationsTable.description })
          .from(recommendationsTable)
          .where(eq(recommendationsTable.id, inv.recommendationId));

        const amount = Number(inv.amount);
        const currentValue = Number(inv.currentValue);
        const gainLoss = currentValue - amount;
        const gainLossPercent = amount > 0 ? (gainLoss / amount) * 100 : 0;

        return {
          id: inv.id,
          recommendationId: inv.recommendationId,
          ticker: rec?.hiddenCode ?? "N/A",
          description: rec?.description ?? "",
          amount,
          insuranceFee: Number(inv.insuranceFee),
          currentValue,
          gainLoss,
          gainLossPercent,
          status: inv.status,
          investedAt: inv.investedAt.toISOString(),
        };
      })
    );

    const totalInvested = enriched.reduce((s, i) => s + i.amount, 0);
    const totalCurrentValue = enriched.reduce((s, i) => s + i.currentValue, 0);
    const totalGainLoss = totalCurrentValue - totalInvested;

    res.json({ investments: enriched, totalInvested, totalCurrentValue, totalGainLoss });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch investments" });
  }
});

export default router;
