import { useGetSubscriptionPlans, useSubscribeToPlan } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Badge } from "@/components/ui"
import { Crown, CheckCircle2, Star } from "lucide-react"

export default function SubscriptionsPage() {
  const { data } = useGetSubscriptionPlans()
  const subscribe = useSubscribeToPlan()

  const plans = data?.plans || [
    { id: "free", name: "Free Investor", tier: "free", price: 0, features: ["Social feed access (with ads)", "View AI recommendations", "Basic market data", "Standard trading dashboard", "Community access"], isCurrentPlan: true },
    { id: "premium_user", name: "Premium Investor", tier: "premium_user", price: 29, features: ["Everything in Free", "Ad-free experience", "Advanced analytics tools", "Track broker recommendation history", "Live consultancy with brokers", "Reveal hidden ticker codes"], isCurrentPlan: false },
    { id: "premium_broker", name: "Premium Broker", tier: "premium_broker", price: 79, features: ["Everything in Premium Investor", "FRIT Signal Execution Engine", "Create private chat rooms", "Set custom consultancy fees", "Advanced broker dashboard", "Verified broker badge"], isCurrentPlan: false },
  ]

  const handleSubscribe = async (planId: string) => {
    try {
      await subscribe.mutateAsync({
        data: { planId, paymentMethod: 'wallet' }
      })
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-12 pb-20 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-accent/10 mb-2">
          <Crown size={48} className="text-accent glow-accent" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">Upgrade Your Arsenal</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Unlock institutional-grade tools, remove ads, and get access to the FRIT signal engine. Pay directly using your Wallet or Offset Fund.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan: any) => (
          <Card key={plan.id} className={`glass-panel relative flex flex-col ${plan.tier === 'premium_broker' ? 'border-accent/50 shadow-[0_0_30px_rgba(251,191,36,0.15)] scale-105 z-10' : ''}`}>
            {plan.tier === 'premium_broker' && (
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent via-yellow-200 to-accent" />
            )}
            
            <CardHeader className="text-center pt-8 pb-4">
              {plan.tier === 'premium_broker' && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-black font-bold uppercase tracking-widest px-4 py-1">
                  Elite Tier
                </Badge>
              )}
              <h3 className="text-xl font-display font-bold text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline justify-center gap-1">
                <span className="text-4xl font-mono font-bold text-white">${plan.price}</span>
                <span className="text-muted-foreground font-mono">/mo</span>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-8 pt-4">
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 size={18} className={plan.tier.includes('premium') ? 'text-accent' : 'text-primary'} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => handleSubscribe(plan.id)}
                disabled={plan.isCurrentPlan || subscribe.isPending}
                className={`w-full h-12 font-bold tracking-widest ${
                  plan.isCurrentPlan ? 'bg-white/10 text-white/50 border-0' :
                  plan.tier === 'premium_broker' ? 'bg-accent hover:bg-accent/90 text-black shadow-lg shadow-accent/20' :
                  'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20'
                }`}
              >
                {plan.isCurrentPlan ? 'CURRENT PLAN' : 'UPGRADE NOW'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
