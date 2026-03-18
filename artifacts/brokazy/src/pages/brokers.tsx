import { useGetBrokers } from "@workspace/api-client-react"
import { Card, CardContent, Button, Badge } from "@/components/ui"
import { Star, Users, MessageCircle, ShieldCheck } from "lucide-react"

export default function BrokersPage() {
  const { data } = useGetBrokers()

  const brokers = data?.brokers || [
    {
      id: 1, displayName: "Sarah Broker", firm: "Goldman Sachs", rating: 4.9, totalFollowers: 12500, successRate: 88.5, isVerified: true,
      specialization: ["Tech", "AI", "Crypto"],
      bio: "15 years experience in emerging tech sectors. Top 1% analyst at Goldman."
    },
    {
      id: 2, displayName: "Michael Chen", firm: "Morgan Stanley", rating: 4.7, totalFollowers: 8300, successRate: 82.1, isVerified: true,
      specialization: ["Energy", "Commodities"],
      bio: "Focusing on renewable energy transitions and macro-economic trends."
    }
  ]

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Verified Brokers</h1>
        <p className="text-muted-foreground">Discover top-performing brokers, view their track records, and join their private inner circles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {brokers.map(broker => (
          <Card key={broker.id} className="hover:border-primary/50 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-1">
                    <div className="w-full h-full rounded-full bg-card border-2 border-transparent"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-1">
                      {broker.displayName}
                      {broker.isVerified && <ShieldCheck size={16} className="text-primary" />}
                    </h3>
                    <p className="text-sm text-muted-foreground">{broker.firm}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/10 text-accent px-2 py-1 rounded-md text-sm font-bold">
                  <Star size={14} className="fill-accent" /> {broker.rating}
                </div>
              </div>

              <p className="text-sm text-foreground/80 mb-4 line-clamp-2">{broker.bio}</p>

              <div className="flex gap-2 mb-6 flex-wrap">
                {broker.specialization.map(spec => (
                  <Badge key={spec} variant="secondary" className="text-xs">{spec}</Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 mb-6">
                <div>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                  <p className="text-lg font-bold text-success">{broker.successRate}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Followers</p>
                  <p className="text-lg font-bold text-white flex items-center gap-1"><Users size={16}/> {(broker.totalFollowers/1000).toFixed(1)}k</p>
                </div>
              </div>

              <Button className="w-full group" variant="outline">
                <MessageCircle size={18} className="mr-2 group-hover:text-primary transition-colors" /> Join Private Room
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
