import { Switch, Route, Router as WouterRouter } from "wouter"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"

import Layout from "./components/layout"
import FeedPage from "./pages/feed"
import MarketplacePage from "./pages/marketplace"
import BrokersPage from "./pages/brokers"
import TradingPage from "./pages/trading"
import WalletPage from "./pages/wallet"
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

// Simple generic Not Found page matching the dark theme
function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-display font-bold text-white mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8">Page not found</p>
      <a href="/" className="px-6 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
        Return Home
      </a>
    </div>
  )
}

// Simple Profile placeholder
function ProfilePage() {
  return (
    <div className="p-8 text-center text-muted-foreground">
      Profile Management Coming Soon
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
        <Route path="/trading" component={TradingPage} />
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
