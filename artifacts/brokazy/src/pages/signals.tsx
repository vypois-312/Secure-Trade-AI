import { useGetAiSignalAlarms, useGetFritSignals } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Badge, Button } from "@/components/ui"
import { Zap, Target, Flame, Activity, Clock, BellRing, ArrowRight } from "lucide-react"

export default function SignalsPage() {
  const { data: alarmsData } = useGetAiSignalAlarms()
  const { data: fritData } = useGetFritSignals()

  const alarms = alarmsData?.alarms || [
    { id: 1, symbol: "ETH", signalType: "breakout", condition: "macd_cross", confidence: 94, status: "active", triggerMessage: "MACD bullish crossover on 4H chart. Strong volume accompanying.", createdAt: new Date().toISOString() },
    { id: 2, symbol: "TSLA", signalType: "watch", condition: "rsi_oversold", confidence: 88, status: "triggered", triggerMessage: "RSI dropped below 30. Reversal highly probable in next 2 sessions.", createdAt: new Date().toISOString() },
    { id: 3, symbol: "SPY", signalType: "sell", condition: "price_below", confidence: 91, status: "expired", triggerMessage: "Failed to hold moving average support.", createdAt: new Date().toISOString() },
  ]

  const frits = fritData?.signals || [
    { id: 1, brokerName: "Marcus Chen", symbol: "NVDA", action: "fire", entryPrice: 875, targetPrice: 920, stopLoss: 840, confidence: 95, timeframe: "swing", rationale: "Institutions accumulating ahead of earnings.", status: "active", executedAt: new Date().toISOString() },
    { id: 2, brokerName: "Sarah Williams", symbol: "AAPL", action: "hit", entryPrice: 185, targetPrice: 198, stopLoss: 180, confidence: 90, timeframe: "intraday", rationale: "Target hit in 4 hours. Great strength.", status: "hit_target", returnPercent: 7.02, executedAt: new Date().toISOString() },
  ]

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
            <Zap className="text-primary glow-primary" size={32} />
            Signal Intelligence
          </h1>
          <p className="text-muted-foreground">Real-time AI alarms and elite broker execution feeds.</p>
        </div>
        <div className="flex items-center gap-4 bg-secondary/50 p-2 rounded-xl border border-white/10">
          <div className="text-center px-4 border-r border-white/10">
            <p className="text-xs text-muted-foreground font-mono uppercase">Active AI</p>
            <p className="text-xl font-bold text-success font-mono">14</p>
          </div>
          <div className="text-center px-4">
            <p className="text-xs text-muted-foreground font-mono uppercase">Hit Rate Today</p>
            <p className="text-xl font-bold text-accent font-mono">82%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Col: AI Alarms */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2 mb-6">
            <BellRing size={20} className="text-primary" /> Automated AI Alarms
          </h2>
          
          {alarms.map((alarm: any) => (
            <Card key={alarm.id} className="glass-panel border-l-4 border-l-primary hover:bg-white/5 transition-colors">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-bold text-white font-mono">{alarm.symbol}</span>
                    <Badge variant="outline" className="uppercase font-mono text-[10px] bg-white/5 border-white/20">
                      {alarm.condition.replace('_', ' ')}
                    </Badge>
                  </div>
                  {alarm.status === 'active' && <div className="w-2 h-2 rounded-full bg-success animate-pulse" />}
                  {alarm.status === 'triggered' && <Badge className="bg-accent text-black text-xs font-bold">TRIGGERED</Badge>}
                  {alarm.status === 'expired' && <Badge variant="secondary" className="text-muted-foreground">EXPIRED</Badge>}
                </div>
                
                <p className="text-sm text-foreground/80 mb-4">{alarm.triggerMessage}</p>
                
                <div className="flex items-center justify-between pt-3 border-t border-white/5 text-sm font-mono">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Target size={14} /> {alarm.signalType.toUpperCase()}
                  </span>
                  <span className="text-success font-bold">CONF: {alarm.confidence}%</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Right Col: FRIT Feed */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2 mb-6">
            <Flame size={20} className="text-destructive" /> Live FRIT Feed
          </h2>

          {frits.map((frit: any) => (
            <Card key={frit.id} className="glass-panel border-white/5 bg-gradient-to-br from-card to-background overflow-hidden relative">
              {frit.action === 'fire' && <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/10 rounded-full blur-3xl" />}
              {frit.action === 'hit' && <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full blur-3xl" />}
              
              <CardContent className="p-5 relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary border border-white/10" />
                    <div>
                      <p className="text-sm font-bold text-white leading-none">{frit.brokerName}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Verified Broker</p>
                    </div>
                  </div>
                  
                  <Badge className={`uppercase tracking-widest font-black ${
                    frit.action === 'fire' ? 'bg-destructive text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]' :
                    frit.action === 'hit' ? 'bg-success text-white shadow-[0_0_10px_rgba(34,197,94,0.5)]' :
                    'bg-secondary text-white'
                  }`}>
                    {frit.action} {frit.symbol}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-black/40 rounded-lg border border-white/5 font-mono text-sm text-center">
                  <div>
                    <p className="text-[10px] text-muted-foreground">ENTRY</p>
                    <p className="text-white">${frit.entryPrice}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">TARGET</p>
                    <p className="text-success">${frit.targetPrice}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">STOP</p>
                    <p className="text-destructive">${frit.stopLoss}</p>
                  </div>
                </div>

                <p className="text-sm text-foreground/80 italic mb-4 border-l-2 border-white/10 pl-3">"{frit.rationale}"</p>

                {frit.status === 'hit_target' && (
                  <div className="p-3 bg-success/10 border border-success/20 rounded-lg flex justify-between items-center">
                    <span className="text-success font-bold text-sm uppercase tracking-widest">Target Achieved</span>
                    <span className="text-success font-mono font-bold text-lg">+{frit.returnPercent}%</span>
                  </div>
                )}
                
                {frit.status === 'active' && (
                  <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10 font-mono tracking-widest text-xs">
                    COPY TRADE <ArrowRight size={14} className="ml-2" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
