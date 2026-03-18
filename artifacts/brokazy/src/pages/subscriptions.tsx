import { Card, CardHeader, CardContent, Button, Badge } from "@/components/ui"
import { Check, Crown, Zap } from "lucide-react"

export default function SubscriptionsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20 pt-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">Elevate Your Trading</h1>
        <p className="text-lg text-muted-foreground">Unlock institutional-grade AI analytics, premium broker access, and advanced portfolio protection.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        
        {/* Basic */}
        <Card className="bg-black/40 border-white/5">
          <CardHeader className="text-center pb-2">
            <h3 className="text-xl font-medium text-muted-foreground mb-2">Free Account</h3>
            <div className="text-4xl font-bold text-white mb-2">$0<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <ul className="space-y-4 mb-8">
              {['Standard Social Feed (Ad Supported)', 'Access to Safe Marketplace', 'Standard Trading Dashboard', 'Basic Wallet Features'].map(feature => (
                <li key={feature} className="flex items-center gap-3 text-sm text-foreground/80">
                  <Check size={18} className="text-muted-foreground" /> {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full" variant="outline" disabled>Current Plan</Button>
          </CardContent>
        </Card>

        {/* Premium User */}
        <Card className="relative border-accent/50 shadow-[0_0_40px_rgba(251,191,36,0.15)] md:scale-105 z-10 bg-card overflow-visible">
          <div className="absolute -top-4 left-0 right-0 flex justify-center">
            <Badge variant="premium" className="px-4 py-1 text-sm font-bold shadow-lg uppercase tracking-wider">Most Popular</Badge>
          </div>
          <CardHeader className="text-center pb-2 pt-10">
            <Crown size={32} className="text-accent mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-accent mb-2">Premium Investor</h3>
            <div className="text-5xl font-bold text-white mb-2">$29<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <ul className="space-y-4 mb-8">
              {['Ad-free Social Experience', 'Premium AI Analytics & Trends', 'Track Broker Historical Accuracy', 'Live 1-on-1 Consultancy Access', 'Discounted Marketplace Insurance (2%)', 'Priority Support'].map(feature => (
                <li key={feature} className="flex items-center gap-3 text-sm text-white">
                  <Check size={18} className="text-accent" /> {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full h-14 text-lg" variant="premium">Upgrade to Premium</Button>
          </CardContent>
        </Card>

        {/* Premium Broker */}
        <Card className="bg-gradient-to-b from-primary/10 to-transparent border-primary/20">
          <CardHeader className="text-center pb-2 pt-8">
            <Zap size={28} className="text-primary mx-auto mb-2" />
            <h3 className="text-xl font-bold text-primary mb-2">Broker Pro</h3>
            <div className="text-4xl font-bold text-white mb-2">$79<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <ul className="space-y-4 mb-8">
              {['Verified Broker Badge', 'Create Private Chat Rooms', 'Charge Monthly Subscription Fees', 'AI Content Composition Tool', 'Advanced Follower Analytics', 'All Premium Investor Features'].map(feature => (
                <li key={feature} className="flex items-center gap-3 text-sm text-foreground/90">
                  <Check size={18} className="text-primary" /> {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full" variant="default">Apply for Broker Pro</Button>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
