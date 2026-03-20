import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable, transactionsTable, investmentsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

router.get("/wallet/balance", async (req, res) => {
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    if (!user) return res.status(404).json({ error: "User not found" });

    const investments = await db
      .select({ amount: investmentsTable.amount })
      .from(investmentsTable)
      .where(eq(investmentsTable.userId, DEMO_USER_ID));

    const investedAmount = investments.reduce((s, i) => s + Number(i.amount), 0);
    const balance = Number(user.walletBalance);

    const OFFSET_PERCENT = 0.20;
    const offsetAccumulated = balance * OFFSET_PERCENT;

    res.json({
      balance,
      investedAmount,
      availableBalance: balance - investedAmount,
      pendingDeposits: 0,
      totalEarnings: investedAmount * 0.023,
      offsetAccumulated: parseFloat(offsetAccumulated.toFixed(2)),
      offsetPercent: 20,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch balance" });
  }
});

router.post("/wallet/deposit", async (req, res) => {
  try {
    const { amount, paymentMethod, cardLast4 } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    const newBalance = Number(user?.walletBalance ?? 0) + Number(amount);

    await db.update(usersTable).set({ walletBalance: String(newBalance) }).where(eq(usersTable.id, DEMO_USER_ID));

    const [tx] = await db
      .insert(transactionsTable)
      .values({
        userId: DEMO_USER_ID,
        type: "deposit",
        amount: String(amount),
        description: `Deposit via ${paymentMethod}${cardLast4 ? ` (*${cardLast4})` : ""}`,
        status: "completed",
      })
      .returning();

    res.json({
      success: true,
      transactionId: tx.id,
      amount: Number(amount),
      newBalance,
      message: "Funds deposited successfully",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to deposit" });
  }
});

router.post("/wallet/withdraw", async (req, res) => {
  try {
    const { amount, destinationAccount } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    const balance = Number(user?.walletBalance ?? 0);

    if (balance < amount) {
      return res.status(400).json({ error: "Insufficient balance" });
    }

    const newBalance = balance - Number(amount);
    await db.update(usersTable).set({ walletBalance: String(newBalance) }).where(eq(usersTable.id, DEMO_USER_ID));

    const [tx] = await db
      .insert(transactionsTable)
      .values({
        userId: DEMO_USER_ID,
        type: "withdrawal",
        amount: String(amount),
        description: `Withdrawal to ${destinationAccount ?? "securities account"}`,
        status: "completed",
      })
      .returning();

    res.json({
      success: true,
      transactionId: tx.id,
      amount: Number(amount),
      newBalance,
      message: "Withdrawal processed successfully",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to withdraw" });
  }
});

router.get("/wallet/transactions", async (req, res) => {
  try {
    const transactions = await db
      .select()
      .from(transactionsTable)
      .where(eq(transactionsTable.userId, DEMO_USER_ID))
      .orderBy(desc(transactionsTable.createdAt))
      .limit(50);

    const result = transactions.map((t) => ({
      id: t.id,
      type: t.type,
      amount: Number(t.amount),
      description: t.description,
      status: t.status,
      createdAt: t.createdAt.toISOString(),
    }));

    res.json({ transactions: result });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

export default router;
