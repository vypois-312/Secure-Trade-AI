import { useGetBrokers } from "@workspace/api-client-react"
import { Card, CardContent, Badge, Button } from "@/components/ui"
import { Star, ShieldCheck, MessageCircle, ChevronRight, Users } from "lucide-react"

export default function BrokersPage() {
  const { data } = useGetBrokers()
  const brokers = data?.brokers || []

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
          <Users className="text-primary" size={32} />
          Verified Broker Directory
        </h1>
        <p className="text-muted-foreground">Discover elite market professionals, view their track records, and join their private chat rooms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brokers.map((broker: any) => (
          <Card key={broker.id} className="glass-panel group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-white/10" />
                  <div>
                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                      {broker.displayName}
                      {broker.isVerified && <ShieldCheck size={16} className="text-primary" />}
                    </h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{broker.firm}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 mb-6 p-3 bg-black/40 rounded-xl border border-white/5 text-center">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Win Rate</p>
                  <p className="font-mono font-bold text-success text-sm">{broker.successRate}%</p>
                </div>
                <div className="border-l border-r border-white/5">
                  <p className="text-[10px] text-muted-foreground uppercase">Rating</p>
                  <p className="font-mono font-bold text-white text-sm flex items-center justify-center gap-1">
                    {broker.rating} <Star size={10} className="text-accent fill-accent" />
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Followers</p>
                  <p className="font-mono font-bold text-white text-sm">{broker.totalFollowers}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {(broker.specialization || []).map((spec: string) => (
                  <Badge key={spec} variant="secondary" className="bg-white/5 text-xs text-muted-foreground border-white/10">
                    {spec}
                  </Badge>
                ))}
              </div>

              <p className="text-sm text-foreground/70 line-clamp-2 mb-6 italic">
                "{broker.bio}"
              </p>

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Private Rooms</div>
                {(broker.chatRooms || []).map((room: any) => (
                  <div key={room.id} className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <MessageCircle size={16} className="text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-white">{room.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">${room.monthlyFee}/mo</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-4 h-8 text-xs">
                      Join <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
