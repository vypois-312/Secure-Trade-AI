import { useGetBrokerRankings } from "@workspace/api-client-react"
import { Card, CardContent, Button, Badge } from "@/components/ui"
import { Trophy, Medal, Star, TrendingUp, Users, Crown, CheckCircle2, ArrowUp, ArrowDown, Minus } from "lucide-react"

export default function RankingsPage() {
  const { data } = useGetBrokerRankings({ period: 'monthly', category: 'profit' })

  const rankings = data?.rankings || [
    { rank: 1, brokerId: 1, displayName: "Marcus Chen", firm: "Goldman Sachs", isVerified: true, totalSignals: 142, successRate: 91.2, totalReturn: 48.5, followers: 12450, badge: "gold", tier: "premium", changeInRank: 0 },
    { rank: 2, brokerId: 2, displayName: "Sarah Williams", firm: "Morgan Stanley", isVerified: true, totalSignals: 89, successRate: 88.4, totalReturn: 32.1, followers: 8920, badge: "silver", tier: "premium", changeInRank: 2 },
    { rank: 3, brokerId: 3, displayName: "David Kim", firm: "JP Morgan", isVerified: true, totalSignals: 215, successRate: 85.1, totalReturn: 28.4, followers: 15100, badge: "bronze", tier: "premium", changeInRank: -1 },
    { rank: 4, brokerId: 4, displayName: "Elena Rostova", firm: "Independent", isVerified: false, totalSignals: 45, successRate: 82.0, totalReturn: 19.2, followers: 3400, badge: "none", tier: "free", changeInRank: 5 },
  ]

  const getMedalColor = (badge: string) => {
    if (badge === 'gold') return "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
    if (badge === 'silver') return "text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.8)]"
    if (badge === 'bronze') return "text-amber-700 drop-shadow-[0_0_8px_rgba(180,83,9,0.8)]"
    return "text-muted-foreground"
  }

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-accent/10 mb-2">
          <Trophy size={48} className="text-accent glow-accent" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">Global Broker Rankings</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Transparent, verifiable performance data. Follow the elite minds of the financial sector.
        </p>
      </div>

      <div className="flex justify-center gap-2 mb-8">
        <div className="bg-secondary/80 backdrop-blur-md p-1 rounded-xl border border-white/10 flex gap-1">
          <Button variant="ghost" className="bg-white/10 text-white hover:bg-white/20">Monthly</Button>
          <Button variant="ghost" className="text-muted-foreground hover:text-white">All Time</Button>
        </div>
      </div>

      <Card className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-black/40 border-b border-white/10 font-mono tracking-widest">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Broker</th>
                <th className="px-6 py-4 text-right">Success Rate</th>
                <th className="px-6 py-4 text-right">30D Return</th>
                <th className="px-6 py-4 text-right">Signals</th>
                <th className="px-6 py-4 text-right">Followers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rankings.map((broker) => (
                <tr key={broker.brokerId} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-5 font-mono text-lg font-bold">
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-center text-muted-foreground">#{broker.rank}</span>
                      {broker.badge !== 'none' && <Medal size={20} className={getMedalColor(broker.badge)} />}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-cyan-500 border border-white/10 flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-base group-hover:text-primary transition-colors">{broker.displayName}</span>
                          {broker.tier === 'premium' && <Crown size={12} className="text-accent" />}
                        </div>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{broker.firm}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right font-mono font-bold text-success text-base">
                    {broker.successRate}%
                  </td>
                  <td className="px-6 py-5 text-right font-mono font-bold text-white text-base">
                    +{broker.totalReturn}%
                  </td>
                  <td className="px-6 py-5 text-right font-mono text-muted-foreground">
                    {broker.totalSignals}
                  </td>
                  <td className="px-6 py-5 text-right font-mono text-muted-foreground">
                    {broker.followers.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
