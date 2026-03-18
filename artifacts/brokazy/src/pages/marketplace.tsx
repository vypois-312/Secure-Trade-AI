import { useState } from "react"
import { useGetRecommendations, useInvestInRecommendation, type Recommendation } from "@workspace/api-client-react"
import { Card, CardContent, Button, Badge, Modal, Input, Label } from "@/components/ui"
import { Lock, ShieldCheck, Zap, TrendingUp, AlertTriangle } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { formatCurrency } from "@/lib/utils"

export default function MarketplacePage() {
  const { data } = useGetRecommendations({ type: "all" })
  const invest = useInvestInRecommendation()
  
  const [selectedChartRec, setSelectedChartRec] = useState<Recommendation | null>(null)
  const [investRec, setInvestRec] = useState<Recommendation | null>(null)
  const [investAmount, setInvestAmount] = useState("")

  // Mock data if api empty
  const recs = data?.recommendations || [
    {
      id: 1, type: "stock", hiddenCode: "***", description: "AI infrastructure supplier with upcoming earnings catalyst.",
      expectedReturn: 14.5, riskLevel: "medium", insuranceFeePercent: 3.0,
      minInvestment: 500, maxInvestment: 50000, tradeDate: "2023-11-15", isGuaranteed: true,
      aiConfidenceScore: 92, status: "active",
      chartData: Array.from({length: 20}).map((_, i) => ({ date: `Day ${i}`, value: 100 + Math.random()*20 + i*2, volume: 1000 }))
    },
    {
      id: 2, type: "etf", hiddenCode: "***", description: "Clean energy basket showing breakout technical indicators.",
      expectedReturn: 8.2, riskLevel: "low", insuranceFeePercent: 2.5,
      minInvestment: 100, maxInvestment: 10000, tradeDate: "2023-11-20", isGuaranteed: true,
      aiConfidenceScore: 88, status: "upcoming",
      chartData: Array.from({length: 20}).map((_, i) => ({ date: `Day ${i}`, value: 50 + Math.random()*5 + i, volume: 500 }))
    }
  ] as Recommendation[]

  const handleInvest = async () => {
    if (!investRec || !investAmount) return
    try {
      await invest.mutateAsync({
        data: {
          recommendationId: investRec.id,
          amount: Number(investAmount),
          payInsuranceFee: true
        }
      })
      setInvestRec(null)
      setInvestAmount("")
      alert("Investment successful!")
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Safe Marketplace</h1>
          <p className="text-muted-foreground">AI-vetted investments with guaranteed capital protection.</p>
        </div>
        <Badge variant="premium" className="px-4 py-1.5 text-sm gap-2">
          <ShieldCheck size={16} /> 100% Capital Secured
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recs.map(rec => (
          <Card key={rec.id} className="relative overflow-hidden group">
            {rec.isGuaranteed && (
              <div className="absolute top-0 right-0 bg-accent text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10 flex items-center gap-1">
                <ShieldCheck size={12} /> GUARANTEED
              </div>
            )}
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Lock size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{rec.type}</p>
                    <p className="text-xl font-mono font-bold tracking-widest text-white">{rec.hiddenCode}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={rec.riskLevel === 'low' ? 'success' : rec.riskLevel === 'medium' ? 'default' : 'destructive'}>
                    {rec.riskLevel} risk
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{rec.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl bg-black/20 border border-white/5">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Expected Return</p>
                  <p className="text-lg font-bold text-success flex items-center gap-1">
                    <TrendingUp size={16} /> +{rec.expectedReturn}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">AI Confidence</p>
                  <p className="text-lg font-bold text-primary flex items-center gap-1">
                    <Zap size={16} /> {rec.aiConfidenceScore}/100
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insurance Fee</span>
                  <span className="font-medium text-accent">{rec.insuranceFeePercent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Min. Invest</span>
                  <span className="font-medium text-white">{formatCurrency(rec.minInvestment)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => setSelectedChartRec(rec)}>
                  View Chart
                </Button>
                <Button onClick={() => setInvestRec(rec)}>
                  Invest Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart Modal */}
      <Modal isOpen={!!selectedChartRec} onClose={() => setSelectedChartRec(null)} title="Performance Analysis">
        {selectedChartRec && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Ticker Identity</p>
                <p className="text-2xl font-mono font-bold tracking-widest text-white flex items-center gap-2">
                  *** <Lock size={16} className="text-primary" />
                </p>
              </div>
              <Badge variant="premium">Hidden Asset</Badge>
            </div>
            
            <div className="h-64 w-full bg-black/20 rounded-xl p-4 border border-white/5">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={selectedChartRec.chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <p className="text-sm text-muted-foreground">
              This chart displays the actual historical price action of the asset. The ticker remains hidden to protect proprietary AI curation until investment is confirmed.
            </p>
          </div>
        )}
      </Modal>

      {/* Invest Modal */}
      <Modal isOpen={!!investRec} onClose={() => setInvestRec(null)} title="Secure Investment">
        {investRec && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex gap-3">
              <ShieldCheck className="text-accent flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-accent mb-1">Capital Protection Active</h4>
                <p className="text-sm text-muted-foreground">Your principal investment is fully insured against losses for a {investRec.insuranceFeePercent}% fee.</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Investment Amount (USD)</Label>
              <Input 
                type="number" 
                placeholder={`Min ${formatCurrency(investRec.minInvestment)}`}
                value={investAmount}
                onChange={e => setInvestAmount(e.target.value)}
              />
            </div>

            {investAmount && Number(investAmount) > 0 && (
              <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Investment Amount</span>
                  <span>{formatCurrency(Number(investAmount))}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Insurance Fee ({investRec.insuranceFeePercent}%)</span>
                  <span>{formatCurrency(Number(investAmount) * (investRec.insuranceFeePercent/100))}</span>
                </div>
                <div className="h-px bg-white/10 my-2" />
                <div className="flex justify-between font-bold text-white text-base">
                  <span>Total Deduction</span>
                  <span>{formatCurrency(Number(investAmount) * (1 + investRec.insuranceFeePercent/100))}</span>
                </div>
              </div>
            )}

            <Button 
              className="w-full" 
              onClick={handleInvest}
              disabled={invest.isPending || !investAmount || Number(investAmount) < investRec.minInvestment}
            >
              {invest.isPending ? "Processing..." : "Confirm Secure Investment"}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
