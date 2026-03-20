import { useState } from "react"
import { useGetBrokerDashboard, useExecuteFritSignal } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Input, Badge, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui"
import { Flame, Target, Pause, LogOut, Activity, Users, DollarSign, TrendingUp, BarChart2, LayoutDashboard, Zap, Trophy, ArrowUpRight, CheckCircle2, XCircle, Clock, Crown } from "lucide-react"
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts"

export default function BrokerDashboardPage() {
  const { data: dashboard } = useGetBrokerDashboard()
  const executeFrit = useExecuteFritSignal()

  const [fritData, setFritData] = useState({
    symbol: "", action: "fire", entryPrice: "", targetPrice: "", stopLoss: "", confidence: "85", timeframe: "swing", rationale: ""
  })

  const stats = {
    totalSignals: dashboard?.totalSignals ?? 142,
    activeSignals: dashboard?.activeSignals ?? 8,
    successRate: dashboard?.successRate ?? 87.5,
    totalFollowers: dashboard?.totalFollowers ?? 12450,
    monthlyRevenue: dashboard?.monthlyRevenue ?? 34500,
    offsetAccumulated: dashboard?.offsetAccumulated ?? 6900,
    rankPosition: dashboard?.rankPosition ?? 3,
    recentSignals: dashboard?.recentSignals ?? [],
    performanceChart: dashboard?.performanceChart ?? Array.from({length: 30}, (_, i) => ({ date: `Day ${i+1}`, value: 10000 + Math.sin(i * 0.3) * 2000 + i * 50, volume: 0 })),
  }

  const handleExecute = async () => {
    try {
      await executeFrit.mutateAsync({
        data: {
          symbol: fritData.symbol.toUpperCase(),
          action: fritData.action as any,
          entryPrice: Number(fritData.entryPrice),
          targetPrice: Number(fritData.targetPrice),
          stopLoss: Number(fritData.stopLoss),
          confidence: Number(fritData.confidence),
          timeframe: fritData.timeframe as any,
          rationale: fritData.rationale
        }
      })
      setFritData({ ...fritData, symbol: "", rationale: "" })
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
            <LayoutDashboard className="text-primary" size={32} />
            Broker Command Center
          </h1>
          <p className="text-muted-foreground">Manage your community, execute Frit signals, and track performance.</p>
        </div>
        <Badge className="bg-accent/20 text-accent border border-accent/30 text-sm py-1.5 px-4 font-mono">
          Global Rank: #{stats.rankPosition}
        </Badge>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Followers", value: stats.totalFollowers.toLocaleString(), icon: Users, color: "text-blue-400" },
          { label: "Success Rate", value: `${stats.successRate}%`, icon: Target, color: "text-success" },
          { label: "Active Signals", value: stats.activeSignals, icon: Activity, color: "text-primary" },
          { label: "Monthly Revenue", value: `$${stats.monthlyRevenue.toLocaleString()}`, icon: DollarSign, color: "text-white" },
        ].map((stat, i) => (
          <Card key={i} className="glass-panel">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <stat.icon size={16} className={stat.color} />
              </div>
              <p className="text-2xl font-display font-bold text-white mt-2">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: FRIT Execution */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border border-destructive/40 bg-card/80 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-destructive via-orange-500 to-destructive" />
            <CardHeader className="pb-4 border-b border-white/5">
              <div className="flex items-center gap-2 text-destructive">
                <Flame size={24} className="animate-pulse" />
                <h2 className="font-display font-bold text-xl tracking-wide">FRIT Execution Engine</h2>
              </div>
              <p className="text-xs text-muted-foreground font-mono">BROADCAST INSTANT TRADING SIGNALS TO ALL FOLLOWERS</p>
            </CardHeader>
            <CardContent className="p-6 space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Symbol</label>
                  <Input 
                    placeholder="e.g. BTC" 
                    className="font-mono text-lg h-12 bg-black/40 border-white/10"
                    value={fritData.symbol}
                    onChange={e => setFritData({...fritData, symbol: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Action</label>
                  <Select value={fritData.action} onValueChange={v => setFritData({...fritData, action: v})}>
                    <SelectTrigger className="h-12 bg-black/40 border-white/10 font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-white/10 text-white">
                      <SelectItem value="fire" className="text-destructive font-bold"><div className="flex items-center gap-2"><Flame size={14}/> FIRE</div></SelectItem>
                      <SelectItem value="hit" className="text-success font-bold"><div className="flex items-center gap-2"><Target size={14}/> HIT</div></SelectItem>
                      <SelectItem value="hold" className="text-muted-foreground font-bold"><div className="flex items-center gap-2"><Pause size={14}/> HOLD</div></SelectItem>
                      <SelectItem value="exit" className="text-white font-bold"><div className="flex items-center gap-2"><LogOut size={14}/> EXIT</div></SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Entry $</label>
                  <Input type="number" className="font-mono bg-black/40 border-white/10" value={fritData.entryPrice} onChange={e=>setFritData({...fritData, entryPrice: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Target $</label>
                  <Input type="number" className="font-mono text-success border-success/30 bg-success/5" value={fritData.targetPrice} onChange={e=>setFritData({...fritData, targetPrice: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Stop $</label>
                  <Input type="number" className="font-mono text-destructive border-destructive/30 bg-destructive/5" value={fritData.stopLoss} onChange={e=>setFritData({...fritData, stopLoss: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-bold text-muted-foreground uppercase">AI Confidence Target</label>
                  <span className="text-xs font-mono text-accent">{fritData.confidence}%</span>
                </div>
                <input 
                  type="range" min="50" max="100" 
                  className="w-full accent-accent"
                  value={fritData.confidence}
                  onChange={e=>setFritData({...fritData, confidence: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Analysis Rationale</label>
                <textarea 
                  className="w-full p-3 bg-black/40 border border-white/10 rounded-lg outline-none text-sm text-white resize-none h-24"
                  placeholder="Explain the technical setup..."
                  value={fritData.rationale}
                  onChange={e=>setFritData({...fritData, rationale: e.target.value})}
                />
              </div>

              <Button 
                onClick={handleExecute}
                disabled={!fritData.symbol || !fritData.entryPrice || executeFrit.isPending}
                className="w-full h-14 bg-gradient-to-r from-destructive to-orange-600 hover:from-destructive/90 hover:to-orange-600/90 text-white font-black tracking-widest text-lg shadow-[0_0_20px_rgba(239,68,68,0.4)] border-0"
              >
                EXECUTE FRIT SIGNAL
              </Button>
            </CardContent>
          </Card>

          {/* Offset Fund */}
          <Card className="bg-gradient-to-br from-accent/20 to-black border-accent/30">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-accent text-sm font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Crown size={14} /> Broker Surplus Offset
                </p>
                <p className="text-3xl font-mono font-bold text-white">${stats.offsetAccumulated.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">20% of subscription revenue auto-allocated.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Charts & History */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="glass-panel h-[400px] flex flex-col">
            <CardHeader className="pb-2 border-b border-white/5">
              <h3 className="font-display font-semibold text-lg flex items-center gap-2">
                <BarChart2 size={18} className="text-primary" /> Performance History (30D)
              </h3>
            </CardHeader>
            <CardContent className="flex-1 p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.performanceChart}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#334155' }} />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          
          <Card className="glass-panel">
            <CardHeader className="border-b border-white/5">
              <h3 className="font-display font-semibold text-lg">Active Chat Rooms</h3>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {[1, 2].map((i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                    <div>
                      <h4 className="font-semibold text-white">VIP Swing Trading Room {i}</h4>
                      <p className="text-xs text-muted-foreground mt-1">128 Members • $49.99/mo</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-white/10 bg-white/5">Manage</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
