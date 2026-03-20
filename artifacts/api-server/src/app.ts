import express, { type Express } from "express";
import cors from "cors";
import healthRouter from "./routes/health";
import authRouter from "./routes/auth";
import feedRouter from "./routes/feed";
import marketplaceRouter from "./routes/marketplace";
import brokersRouter from "./routes/brokers";
import brokerDashboardRouter from "./routes/broker-dashboard";
import tradingRouter from "./routes/trading";
import walletRouter from "./routes/wallet";
import subscriptionsRouter from "./routes/subscriptions";
import affiliateRouter from "./routes/affiliate";
import rankingsRouter from "./routes/rankings";
import signalsRouter from "./routes/signals";
import newsRouter from "./routes/news";
import calculatorRouter from "./routes/calculator";

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", healthRouter);
app.use("/api", authRouter);
app.use("/api", feedRouter);
app.use("/api", marketplaceRouter);
app.use("/api", brokerDashboardRouter);
app.use("/api", brokersRouter);
app.use("/api", tradingRouter);
app.use("/api", walletRouter);
app.use("/api", subscriptionsRouter);
app.use("/api", affiliateRouter);
app.use("/api", rankingsRouter);
app.use("/api", signalsRouter);
app.use("/api", newsRouter);
app.use("/api", calculatorRouter);

export default app;
