import { Switch, Route, Router as WouterRouter } from "wouter"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"

import Layout from "./components/layout"
import FeedPage from "./pages/feed"
import MarketplacePage from "./pages/marketplace"
import BrokersPage from "./pages/brokers"
import BrokerDashboardPage from "./pages/broker-dashboard"
import RankingsPage from "./pages/rankings"
import SignalsPage from "./pages/signals"
import TradingPage from "./pages/trading"
import WalletPage from "./pages/wallet"
import NewsPage from "./pages/news"
import SubscriptionsPage from "./pages/subscriptions"
import AffiliatePage from "./pages/affiliate"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    }
  }
})

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-display font-bold text-white mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8">Page not found in the Brokazy Terminal.</p>
      <a href="/" className="px-8 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
        Return Home
      </a>
    </div>
  )
}

function ProfilePage() {
  return (
    <div className="p-12 text-center text-muted-foreground font-mono tracking-widest uppercase">
      Profile Management Module Loading...
    </div>
  )
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={FeedPage} />
        <Route path="/marketplace" component={MarketplacePage} />
        <Route path="/brokers" component={BrokersPage} />
        <Route path="/broker-dashboard" component={BrokerDashboardPage} />
        <Route path="/rankings" component={RankingsPage} />
        <Route path="/signals" component={SignalsPage} />
        <Route path="/trading" component={TradingPage} />
        <Route path="/news" component={NewsPage} />
        <Route path="/wallet" component={WalletPage} />
        <Route path="/subscriptions" component={SubscriptionsPage} />
        <Route path="/affiliate" component={AffiliatePage} />
        <Route path="/profile" component={ProfilePage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App;
