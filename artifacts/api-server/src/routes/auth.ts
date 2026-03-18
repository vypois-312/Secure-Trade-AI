import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

router.get("/auth/me", async (req, res) => {
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    if (!user) return res.status(401).json({ error: "Not authenticated" });

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl ?? null,
      role: user.role,
      isPremium: user.isPremium,
      walletBalance: Number(user.walletBalance),
      subscriptionTier: user.subscriptionTier,
      createdAt: user.createdAt.toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

router.put("/users/profile", async (req, res) => {
  try {
    const { displayName, avatarUrl } = req.body;
    const [updated] = await db
      .update(usersTable)
      .set({ displayName, avatarUrl })
      .where(eq(usersTable.id, DEMO_USER_ID))
      .returning();

    res.json({
      id: updated.id,
      username: updated.username,
      email: updated.email,
      displayName: updated.displayName,
      avatarUrl: updated.avatarUrl ?? null,
      role: updated.role,
      isPremium: updated.isPremium,
      walletBalance: Number(updated.walletBalance),
      subscriptionTier: updated.subscriptionTier,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

export default router;
