import { Link, useLocation } from "wouter"
import { motion } from "framer-motion"
import { 
  Home, Shield, Users, LineChart, Wallet, Crown, ShoppingBag, 
  User as UserIcon, Bell, LogOut, Zap, Trophy, LayoutDashboard, Newspaper
} from "lucide-react"
import { useGetMe } from "@workspace/api-client-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { path: "/", label: "Feed", icon: Home },
  { path: "/marketplace", label: "Marketplace", icon: Shield },
  { path: "/brokers", label: "Brokers", icon: Users },
  { path: "/rankings", label: "Rankings", icon: Trophy },
  { path: "/signals", label: "Signals", icon: Zap },
  { path: "/trading", label: "Trading", icon: LineChart },
  { path: "/news", label: "News", icon: Newspaper },
  { path: "/wallet", label: "Wallet", icon: Wallet },
  { path: "/affiliate", label: "Shop", icon: ShoppingBag },
  { path: "/subscriptions", label: "Premium", icon: Crown },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation()
  const { data: user } = useGetMe({ query: { retry: false } })

  const currentUser = user || {
    username: "investor_x",
    displayName: "Alex Investor",
    subscriptionTier: "premium_user",
    walletBalance: 45250.00,
    role: "broker" // For demo purposes
  }

  const navItems = [...NAV_ITEMS]
  if (currentUser.role === 'broker') {
    navItems.splice(3, 0, { path: "/broker-dashboard", label: "Broker Dashboard", icon: LayoutDashboard })
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="w-64 hidden lg:flex flex-col border-r border-white/5 bg-card/40 backdrop-blur-2xl relative z-20">
        <div className="p-6 flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Brokazy Global" className="w-10 h-10 rounded-xl object-cover glow-primary" />
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-tight text-white leading-tight">Brokazy</span>
            <span className="text-[10px] text-primary font-semibold uppercase tracking-widest">Global Group</span>
          </div>
        </div>
        
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.path
            const Icon = item.icon
            const isPremium = item.label === "Premium"
            return (
              <Link key={item.path} href={item.path} className="block">
                <div className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 relative group",
                  isActive ? (isPremium ? "text-accent bg-accent/10" : "text-white bg-primary/10") : "text-muted-foreground hover:text-white hover:bg-white/5",
                  isPremium && !isActive && "hover:text-accent"
                )}>
                  {isActive && (
                    <motion.div 
                      layoutId="activeNav" 
                      className={cn("absolute left-0 w-1 h-6 rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.8)]", isPremium ? "bg-accent shadow-accent" : "bg-primary")} 
                    />
                  )}
                  <Icon size={18} className={cn("transition-colors", isActive ? (isPremium ? "text-accent" : "text-primary") : "text-muted-foreground")} />
                  {item.label}
                  
                  {isPremium && currentUser.subscriptionTier !== "free" && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-accent glow-accent" />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-white/5">
          <Link href="/profile" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center overflow-hidden border border-white/10">
              <UserIcon size={16} className="text-muted-foreground" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate text-white">{currentUser.displayName}</p>
              <p className="text-xs text-muted-foreground truncate">@{currentUser.username}</p>
            </div>
            <LogOut size={16} className="text-muted-foreground" />
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 bg-background/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="lg:hidden flex items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Brokazy" className="w-8 h-8 rounded-lg" />
            <span className="font-display font-bold text-lg text-white">Brokazy</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
             <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">System Operational</span>
          </div>

          <div className="flex items-center gap-5">
            {currentUser.subscriptionTier !== "free" && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                <Crown size={14} className="text-accent" />
                <span className="text-xs font-semibold text-accent uppercase tracking-wide">Premium</span>
              </div>
            )}
            
            <Link href="/wallet" className="flex items-center gap-3 group cursor-pointer border border-white/5 bg-white/5 rounded-xl px-3 py-1.5 hover:bg-white/10 transition-colors">
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Net Balance</p>
                <p className="text-sm font-bold text-white font-numbers">${currentUser.walletBalance.toLocaleString()}</p>
              </div>
              <div className="p-1.5 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                <Wallet size={16} className="text-primary" />
              </div>
            </Link>
            
            <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors relative text-muted-foreground hover:text-white border border-white/5">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary glow-primary" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 scroll-smooth">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-full max-w-[1600px] mx-auto"
          >
            {children}
          </motion.div>
        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t border-white/5 bg-card/90 backdrop-blur-xl z-50 p-2 flex justify-around px-4">
        {navItems.slice(0, 5).map((item) => (
          <Link key={item.path} href={item.path} className="flex flex-col items-center p-2 rounded-lg">
            <item.icon size={20} className={location === item.path ? "text-primary" : "text-muted-foreground"} />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
