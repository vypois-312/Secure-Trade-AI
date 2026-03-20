# Brokazy Global Group - Financial Ecosystem Platform

## Overview

A comprehensive AI-powered investment marketplace and social trading platform built as a pnpm workspace monorepo. "Brokazy Global Group" is a full-stack Silicon Valley-grade financial product with social feed, safe investment marketplace, broker tools, AI signals, trading terminal, affiliate shopping, and wallet.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS (dark financial terminal theme)
- **Backend**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec → React Query hooks + Zod schemas)
- **Charts**: Recharts (candlestick, area, composed charts)
- **Animation**: Framer Motion

## Core Features

### 20% Mandatory Offset Engine
Every monetary transaction across the ecosystem automatically calculates a 20% mandatory offset that accumulates as a surplus fund. Displayed prominently in:
- Wallet page: "Surplus Offset Fund" gold card
- Trading terminal: "OFFSET FUND 20%" in the order panel
- Broker Dashboard: "Broker Surplus Offset" section

### Frit (Fire+Hit) System
Broker quick signal execution system with 4 action types:
- 🔥 FIRE: Enter position
- 🎯 HIT: Target reached
- ⏸ HOLD: Maintain position
- 🚪 EXIT: Close position
Timeframes: Scalp / Intraday / Swing / Position

### Safe Investment Marketplace
- AI-filtered rumors from brokerage firms — ticker codes HIDDEN (shown as ***-ETF-A etc.)
- 3% insurance fee on all investments
- AI Confidence Score badges (>90 green, >80 amber, else red)
- 20% mandatory offset applied to all investments

### Broker Rankings Leaderboard
- Full leaderboard with rank badges (🥇🥈🥉)
- Filter by period: Weekly / Monthly / All Time
- Sort by: Profit / Accuracy / Followers / Signals
- Real-time rank change indicators (▲▼)

### AI Signal Alarms
- Automated alerts based on RSI, MACD, Volume Spike, Pattern Detection
- Active pulse indicators and confidence scores
- Live FRIT Signal Feed showing broker executions

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express 5 API (port 8080)
│   └── brokazy/            # React+Vite frontend (port from $PORT)
├── lib/
│   ├── api-spec/           # OpenAPI 3.1 spec + Orval codegen
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas
│   └── db/                 # Drizzle ORM schema + DB connection
└── scripts/                # Utility scripts
```

## Frontend Pages

| Route | Description |
|-------|-------------|
| `/` | Home Feed — social posts, FRIT signal highlights, AI Market Pulse |
| `/marketplace` | Safe Investment Marketplace — hidden tickers, 3% insurance, AI scores |
| `/brokers` | Broker Discovery — verified broker profiles, chat rooms |
| `/rankings` | Global Broker Rankings — leaderboard by profit/accuracy/followers |
| `/signals` | AI Signal Alarms + Live FRIT Feed |
| `/trading` | Trading Terminal — candlestick charts, order placement, stop-loss required |
| `/news` | Global Market Intelligence — categorized news with sentiment |
| `/wallet` | Financial Center — balance, 20% Offset Fund, transactions |
| `/broker-dashboard` | Broker Command Center — FRIT execution engine, performance charts |
| `/subscriptions` | Subscription Plans — Free / Premium Investor / Premium Broker |
| `/affiliate` | Affiliate Marketplace — shopping with commission tracking |
| `/profile` | User profile |

## API Routes

| Endpoint | Description |
|----------|-------------|
| `GET /api/auth/me` | Current user |
| `GET /api/feed/posts` | Social feed |
| `GET /api/marketplace/recommendations` | AI-filtered investment picks |
| `POST /api/marketplace/invest` | Invest with 20% offset + 3% insurance |
| `GET /api/brokers` | Broker listings |
| `GET /api/brokers/dashboard` | Broker command center data |
| `GET /api/rankings/brokers` | Broker leaderboard |
| `GET /api/signals/ai-alarms` | AI signal alarms |
| `POST /api/signals/ai-alarms` | Create alarm |
| `GET /api/signals/frit` | Frit signal feed |
| `POST /api/signals/frit` | Execute Frit signal (broker) |
| `GET /api/trading/orders` | Trading orders + positions |
| `POST /api/trading/orders` | Place trading order |
| `GET /api/wallet/balance` | Balance with offset accumulation |
| `POST /api/wallet/deposit` | Deposit funds |
| `POST /api/wallet/withdraw` | Withdraw funds |
| `GET /api/news` | Market news by category |
| `POST /api/calculator/offset` | Calculate 20% mandatory offset |
| `GET /api/subscriptions/plans` | Subscription plan list |
| `POST /api/subscriptions/subscribe` | Subscribe to plan |
| `GET /api/affiliate/products` | Affiliate product catalog |

## Development

```bash
# Start API server
pnpm --filter @workspace/api-server run dev

# Start frontend
pnpm --filter @workspace/brokazy run dev

# Regenerate API client from spec
pnpm --filter @workspace/api-spec run codegen

# Push DB schema changes
pnpm --filter @workspace/db run push
```

## Key Design Decisions

- **DEMO_USER_ID = 1**: All routes operate on demo user (no auth required for MVP)
- **20% Offset**: Applied at calculator layer (`calculateOffset()` in calculator.ts) and displayed transparently in every transaction
- **Hidden tickers**: Marketplace recommendations show obfuscated codes (***-ETF-A) until investment confirmed — prevents market manipulation
- **Stop-loss required**: All trading orders require stop-loss to be set (financial safety)
- **Route ordering**: `brokerDashboardRouter` mounted BEFORE `brokersRouter` to prevent `/brokers/:id` catching `/brokers/dashboard`
