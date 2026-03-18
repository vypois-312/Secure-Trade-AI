import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable, transactionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

const PLANS = [
  {
    id: "free",
    name: "Free",
    tier: "free" as const,
    price: 0,
    billingCycle: "monthly" as const,
    features: [
      "Social feed access",
      "View AI recommendations (hidden tickers)",
      "Basic market data",
      "Standard trading dashboard",
      "Community access",
      "Ads displayed on feed",
    ],
  },
  {
    id: "premium_user",
    name: "Premium Investor",
    tier: "premium_user" as const,
    price: 29,
    billingCycle: "monthly" as const,
    features: [
      "Everything in Free",
      "Ad-free experience",
      "Advanced analytics tools",
      "Track broker recommendation history",
      "Live consultancy with brokers",
      "Reveal hidden ticker codes",
      "Priority investment slots",
      "Insurance fee discount (2.5%)",
    ],
  },
  {
    id: "premium_broker",
    name: "Premium Broker",
    tier: "premium_broker" as const,
    price: 79,
    billingCycle: "monthly" as const,
    features: [
      "Everything in Premium Investor",
      "AI-powered content composer",
      "Create private chat rooms",
      "Set custom consultancy fees",
      "Advanced broker dashboard",
      "AI stock analysis tools",
      "Verified broker badge",
      "Revenue share from room members",
    ],
  },
];

router.get("/subscriptions/plans", async (req, res) => {
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    const currentTier = user?.subscriptionTier ?? "free";

    const plans = PLANS.map((p) => ({
      ...p,
      isCurrentPlan: p.tier === currentTier,
    }));

    res.json({ plans, currentTier });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch plans" });
  }
});

router.post("/subscriptions/subscribe", async (req, res) => {
  try {
    const { planId, paymentMethod, cardLast4 } = req.body;
    const plan = PLANS.find((p) => p.id === planId);
    if (!plan) return res.status(404).json({ error: "Plan not found" });

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));

    if (paymentMethod === "wallet" && plan.price > 0) {
      const balance = Number(user?.walletBalance ?? 0);
      if (balance < plan.price) {
        return res.status(400).json({ error: "Insufficient wallet balance" });
      }
      await db
        .update(usersTable)
        .set({ walletBalance: String(balance - plan.price) })
        .where(eq(usersTable.id, DEMO_USER_ID));
    }

    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1);

    await db
      .update(usersTable)
      .set({
        subscriptionTier: plan.tier,
        isPremium: plan.tier !== "free",
        subscriptionExpiresAt: expiresAt,
      })
      .where(eq(usersTable.id, DEMO_USER_ID));

    if (plan.price > 0) {
      await db.insert(transactionsTable).values({
        userId: DEMO_USER_ID,
        type: "subscription",
        amount: String(plan.price),
        description: `${plan.name} subscription`,
        status: "completed",
      });
    }

    res.json({
      success: true,
      message: `Successfully subscribed to ${plan.name}`,
      newTier: plan.tier,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to subscribe" });
  }
});

export default router;
