import { Link, useLocation } from "wouter"
import { motion } from "framer-motion"
import { 
  Home, 
  BarChart2, 
  Users, 
  LineChart, 
  Wallet, 
  Crown, 
  ShoppingBag, 
  User as UserIcon,
  Bell,
  LogOut,
  Sparkles
} from "lucide-react"
import { useGetMe } from "@workspace/api-client-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { path: "/", label: "Feed", icon: Home },
  { path: "/marketplace", label: "Marketplace", icon: BarChart2 },
  { path: "/brokers", label: "Brokers", icon: Users },
  { path: "/trading", label: "Trading", icon: LineChart },
  { path: "/wallet", label: "Wallet", icon: Wallet },
  { path: "/subscriptions", label: "Premium", icon: Crown },
  { path: "/affiliate", label: "Shop", icon: ShoppingBag },
  { path: "/profile", label: "Profile", icon: UserIcon },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation()
  const { data: user } = useGetMe({ query: { retry: false } })

  // Fallback mock user if api fails
  const currentUser = user || {
    username: "investor_x",
    displayName: "Alex Investor",
    subscriptionTier: "premium_user",
    walletBalance: 45250.00
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground">
      {/* Sidebar */}
      <aside className="w-72 hidden lg:flex flex-col border-r border-white/5 bg-card/30 backdrop-blur-xl relative z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center shadow-lg shadow-primary/30">
            <Sparkles className="text-white" size={24} />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-white">Brokazy</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.path
            const Icon = item.icon
            return (
              <Link key={item.path} href={item.path} className="block">
                <div className={cn(
                  "flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium transition-all duration-300 relative group",
                  isActive ? "text-white bg-white/10" : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}>
                  {isActive && (
                    <motion.div 
                      layoutId="activeNav" 
                      className="absolute left-0 w-1 h-8 bg-primary rounded-r-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" 
                    />
                  )}
                  <Icon size={20} className={cn("transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
                  {item.label}
                  
                  {item.label === "Premium" && currentUser.subscriptionTier !== "free" && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                  )}
                </div>
              </Link>
            )
          })}
        </nav>
        
        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
              <UserIcon size={20} className="text-muted-foreground" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate text-white">{currentUser.displayName}</p>
              <p className="text-xs text-muted-foreground truncate">@{currentUser.username}</p>
            </div>
            <button className="text-muted-foreground hover:text-white transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative">
        {/* Topbar */}
        <header className="h-20 border-b border-white/5 bg-background/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="lg:hidden flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
              <Sparkles className="text-white" size={18} />
            </div>
            <span className="font-display font-bold text-xl text-white">Brokazy</span>
          </div>
          
          <div className="hidden lg:block">
            <h1 className="text-xl font-display font-semibold capitalize text-white">
              {location === "/" ? "Home Feed" : location.substring(1).replace("-", " ")}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            {currentUser.subscriptionTier !== "free" && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                <Crown size={14} className="text-accent" />
                <span className="text-xs font-semibold text-accent">Premium Member</span>
              </div>
            )}
            
            <Link href="/wallet" className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                <Wallet size={18} className="text-primary" />
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-xs text-muted-foreground">Balance</p>
                <p className="text-sm font-bold text-white">${currentUser.walletBalance.toLocaleString()}</p>
              </div>
            </Link>
            
            <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors relative text-muted-foreground hover:text-white">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full max-w-7xl mx-auto"
          >
            {children}
          </motion.div>
        </div>
      </main>
      
      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t border-white/5 bg-card/80 backdrop-blur-xl z-50 p-2 flex justify-around">
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <Link key={item.path} href={item.path} className="flex flex-col items-center p-2 rounded-lg">
            <item.icon size={20} className={location === item.path ? "text-primary" : "text-muted-foreground"} />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
