import { useState } from "react"
import { useGetRecommendations, useInvestInRecommendation, type Recommendation } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, Input } from "@/components/ui"
import { Shield, ShieldCheck, Lock, Unlock, AlertTriangle, TrendingUp, ChevronRight } from "lucide-react"
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

export default function MarketplacePage() {
  const { data } = useGetRecommendations()
  const investMutation = useInvestInRecommendation()
  
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null)
  const [investAmount, setInvestAmount] = useState("")
  const [revealedCharts, setRevealedCharts] = useState<Record<number, boolean>>({})

  const recs = data?.recommendations || []

  const handleInvest = async () => {
    if (!selectedRec || !investAmount) return
    try {
      await investMutation.mutateAsync({
        data: {
          recommendationId: selectedRec.id,
          amount: Number(investAmount),
          payInsuranceFee: true
        }
      })
      setSelectedRec(null)
      setInvestAmount("")
    } catch (e) {
      console.error(e)
    }
  }

  // Offset Engine Calculation
  const amountNum = Number(investAmount) || 0
  const offsetAmount = amountNum * 0.20
  const netAmount = amountNum * 0.80
  const insuranceFee = amountNum * 0.03
  const totalRequired = amountNum + insuranceFee

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
            <ShieldCheck className="text-success" size={32} />
            Safe Investment Marketplace
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            AI-filtered, broker-verified opportunities. Capital protected by our 3% insurance guarantee. 
            Tickers are hidden to prevent market manipulation.
          </p>
        </div>
        <div className="flex gap-2 bg-secondary p-1 rounded-lg border border-white/10">
          <Button variant="ghost" size="sm" className="bg-white/10 text-white shadow-sm">All</Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">Stocks</Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">ETFs</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {recs.map(rec => (
          <Card key={rec.id} className="glass-panel flex flex-col relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10" />
            
            <CardHeader className="pb-4 border-b border-white/5 relative z-10">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className="bg-black/50 font-mono text-lg py-1 px-3 border-white/20 text-white tracking-widest flex items-center gap-2">
                  <Lock size={14} className="text-primary" /> {rec.hiddenCode}
                </Badge>
                {rec.aiConfidenceScore > 90 ? (
                  <Badge className="bg-success text-success-foreground font-mono shadow-[0_0_10px_rgba(34,197,94,0.4)]">
                    AI Score: {rec.aiConfidenceScore}%
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="font-mono text-accent bg-accent/10 border border-accent/20">
                    AI Score: {rec.aiConfidenceScore}%
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                <span>{rec.type}</span> • 
                <span className={rec.riskLevel === 'low' ? 'text-success' : rec.riskLevel === 'high' ? 'text-destructive' : 'text-accent'}>
                  {rec.riskLevel} Risk
                </span>
              </div>
            </CardHeader>

            <CardContent className="pt-6 flex-1 flex flex-col relative z-10">
              <p className="text-foreground/90 text-sm mb-6 flex-1 leading-relaxed">
                {rec.description}
              </p>

              {revealedCharts[rec.id] ? (
                <div className="h-32 w-full mb-6 bg-black/20 rounded-lg p-2 border border-white/5">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={rec.chartData}>
                      <defs>
                        <linearGradient id={`grad-${rec.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill={`url(#grad-${rec.id})`} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <Button 
                  variant="outline" 
                  className="w-full mb-6 border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white"
                  onClick={() => setRevealedCharts(prev => ({ ...prev, [rec.id]: true }))}
                >
                  <TrendingUp size={16} className="mr-2" /> View Technical Chart
                </Button>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-secondary/50 rounded-xl border border-white/5">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Expected Return</p>
                  <p className="text-xl font-bold text-success font-mono">+{rec.expectedReturn}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Insurance Fee</p>
                  <p className="text-xl font-bold text-white font-mono">{rec.insuranceFeePercent}%</p>
                </div>
              </div>

              <Button 
                onClick={() => setSelectedRec(rec)}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold tracking-wide shadow-lg shadow-primary/25 h-12"
              >
                INVEST SECURELY <ChevronRight size={18} className="ml-1" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedRec} onOpenChange={(open) => !open && setSelectedRec(null)}>
        <DialogContent className="bg-card border-white/10 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display flex items-center gap-2 text-white">
              <ShieldCheck className="text-success" /> Secure Investment
            </DialogTitle>
          </DialogHeader>
          
          {selectedRec && (
            <div className="space-y-6 pt-4">
              <div className="p-4 bg-secondary/50 rounded-xl border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Asset Code</span>
                  <span className="font-mono font-bold text-white">{selectedRec.hiddenCode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Expected Return</span>
                  <span className="font-mono font-bold text-success">+{selectedRec.expectedReturn}%</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-white">Investment Amount ($)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">$</span>
                  <Input 
                    type="number" 
                    value={investAmount} 
                    onChange={(e) => setInvestAmount(e.target.value)}
                    className="pl-8 h-14 bg-background border-white/10 text-lg font-mono"
                    placeholder="1,000"
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground font-mono">
                  <span>Min: ${selectedRec.minInvestment}</span>
                  <span>Max: ${selectedRec.maxInvestment}</span>
                </div>
              </div>

              {amountNum > 0 && (
                <div className="p-5 bg-black/40 rounded-xl border border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-2 flex items-center gap-2">
                    <AlertTriangle size={12} /> Execution Engine Breakdown
                  </h4>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Base Amount</span>
                    <span className="font-mono text-white">${amountNum.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-accent flex items-center gap-1.5 cursor-help" title="20% offset automatically allocated to your surplus fund">
                      Mandatory Offset (20%)
                    </span>
                    <span className="font-mono text-accent">-${offsetAmount.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pb-3 border-b border-white/10">
                    <span className="text-muted-foreground">Insurance Fee (3%)</span>
                    <span className="font-mono text-white">${insuranceFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center font-bold pt-1">
                    <span className="text-white">Net Working Capital</span>
                    <span className="font-mono text-white text-lg">${netAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-muted-foreground">
                    <span>Total Deducted</span>
                    <span className="font-mono">${totalRequired.toFixed(2)}</span>
                  </div>
                </div>
              )}

              <Button 
                onClick={handleInvest} 
                disabled={!investAmount || amountNum < selectedRec.minInvestment || investMutation.isPending}
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-cyan-500 hover:from-primary/90 hover:to-cyan-500/90 text-white border-0"
              >
                {investMutation.isPending ? "Processing..." : "Confirm Secure Investment"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
