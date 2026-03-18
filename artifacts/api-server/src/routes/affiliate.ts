import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { affiliateProductsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/affiliate/products", async (req, res) => {
  try {
    const category = req.query.category as string;

    let products = category
      ? await db
          .select()
          .from(affiliateProductsTable)
          .where(eq(affiliateProductsTable.category, category as any))
      : await db.select().from(affiliateProductsTable);

    const result = products.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      price: Number(p.price),
      imageUrl: p.imageUrl,
      category: p.category,
      provider: p.provider,
      providerLogo: p.providerLogo,
      rating: Number(p.rating),
      reviewCount: p.reviewCount,
      affiliateUrl: p.affiliateUrl,
      isLoanEligible: p.isLoanEligible,
    }));

    const categories = ["ecommerce", "delivery", "edtech", "car", "real_estate"];
    res.json({ products: result, categories, total: result.length });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch affiliate products" });
  }
});

export default router;
