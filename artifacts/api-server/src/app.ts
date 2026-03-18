import express, { type Express } from "express";
import cors from "cors";
import healthRouter from "./routes/health";
import authRouter from "./routes/auth";
import feedRouter from "./routes/feed";
import marketplaceRouter from "./routes/marketplace";
import brokersRouter from "./routes/brokers";
import tradingRouter from "./routes/trading";
import walletRouter from "./routes/wallet";
import subscriptionsRouter from "./routes/subscriptions";
import affiliateRouter from "./routes/affiliate";

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", healthRouter);
app.use("/api", authRouter);
app.use("/api", feedRouter);
app.use("/api", marketplaceRouter);
app.use("/api", brokersRouter);
app.use("/api", tradingRouter);
app.use("/api", walletRouter);
app.use("/api", subscriptionsRouter);
app.use("/api", affiliateRouter);

export default app;
