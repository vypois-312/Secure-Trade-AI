import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

export const MANDATORY_OFFSET_PERCENT = 0.20;
export const INSURANCE_FEE_PERCENT = 0.03;

export function calculateOffset(amount: number): {
  originalAmount: number;
  offsetAmount: number;
  offsetPercent: number;
  netAmount: number;
  breakdown: { baseAmount: number; mandatoryOffset: number; insuranceFee: number; netToInvest: number };
} {
  const offsetAmount = amount * MANDATORY_OFFSET_PERCENT;
  const netAmount = amount - offsetAmount;
  const insuranceFee = netAmount * INSURANCE_FEE_PERCENT;

  return {
    originalAmount: amount,
    offsetAmount: parseFloat(offsetAmount.toFixed(2)),
    offsetPercent: 20,
    netAmount: parseFloat(netAmount.toFixed(2)),
    breakdown: {
      baseAmount: amount,
      mandatoryOffset: parseFloat(offsetAmount.toFixed(2)),
      insuranceFee: parseFloat(insuranceFee.toFixed(2)),
      netToInvest: parseFloat((netAmount - insuranceFee).toFixed(2)),
    },
  };
}

let totalSurplusAccumulated = 142870.50;

router.post("/calculator/offset", async (req, res) => {
  try {
    const { amount, transactionType } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const calc = calculateOffset(Number(amount));
    totalSurplusAccumulated += calc.offsetAmount;

    res.json({
      ...calc,
      surplusAccumulated: parseFloat(totalSurplusAccumulated.toFixed(2)),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Calculation failed" });
  }
});

export default router;
