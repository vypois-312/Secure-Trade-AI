import { useState } from "react"
import { useGetFeedPosts, useCreatePost, useLikePost, type Post } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Badge } from "@/components/ui"
import { formatDistanceToNow } from "date-fns"
import { MessageSquare, Heart, Share2, TrendingUp, Sparkles, Image as ImageIcon, Flame, Radio, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

export default function FeedPage() {
  const { data: feedData, refetch } = useGetFeedPosts()
  const createPost = useCreatePost()
  const likePost = useLikePost()
  
  const [content, setContent] = useState("")

  const posts = feedData?.posts || [
    {
      id: 1, authorName: "Marcus Chen", authorRole: "broker", content: "BREAKING: Major institutional accumulation detected in semiconductor space. Our AI has flagged 3 names with >90% confidence. Preparing to share in VIP room later today. Stay tuned! #AI #Semiconductors",
      likes: 847, comments: 124, isLiked: false, createdAt: new Date().toISOString(), ticker: "NVDA"
    },
    {
      id: 2, authorName: "Sarah Williams", authorRole: "broker", content: "Just closed a 31% gain on our last call in 18 days. Risk management and patience are everything in this market. Stop-loss saved us from the dip. The system works!",
      likes: 532, comments: 89, isLiked: true, createdAt: new Date(Date.now() - 3600000).toISOString()
    }
  ] as Post[]

  const handlePost = async () => {
    if (!content) return
    try {
      await createPost.mutateAsync({ data: { content } })
      setContent("")
      refetch()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
      <div className="lg:col-span-8 space-y-6">
        
        {/* Create Post */}
        <Card className="glass-panel overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-cyan-400 to-transparent" />
          <CardContent className="p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary border border-white/10 flex-shrink-0" />
              <textarea 
                className="flex-1 bg-transparent border-none outline-none resize-none text-foreground placeholder:text-muted-foreground min-h-[60px] text-lg font-light"
                placeholder="Broadcast your market analysis..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-white/5">
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10"><ImageIcon size={18} /></Button>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10"><TrendingUp size={18} /></Button>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"><Flame size={18} /></Button>
              </div>
              <Button 
                onClick={handlePost} 
                disabled={!content || createPost.isPending}
                className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/25"
              >
                Broadcast
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* FRIT Signal Highlight */}
        <Card className="border border-destructive/30 bg-destructive/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
             <Flame size={120} className="text-destructive" />
           </div>
           <CardContent className="p-6 relative z-10">
             <div className="flex items-center gap-3 mb-4">
               <Badge className="bg-destructive hover:bg-destructive text-white uppercase tracking-widest text-[10px] px-2 py-0.5 glow-destructive flex items-center gap-1">
                 <Flame size={12} /> FIRE SIGNAL
               </Badge>
               <span className="text-xs text-muted-foreground font-mono">EXECUTED 2M AGO</span>
             </div>
             <p className="text-xl font-medium text-white mb-4">
               "Initiating massive long position on <span className="text-primary font-bold">ETH</span>. Momentum oscillators breaking out of 6-month consolidation. Target $4,200."
             </p>
             <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground bg-black/40 p-3 rounded-lg border border-white/5">
                <div>ENTRY: <span className="text-white">$3,150</span></div>
                <div>STOP: <span className="text-destructive">$2,980</span></div>
                <div>CONF: <span className="text-success">94%</span></div>
             </div>
           </CardContent>
        </Card>

        {/* Feed */}
        <div className="space-y-6">
          {posts.map((post, i) => (
            <div key={post.id}>
              {/* Ad Banner simulation for Free Users */}
              {i === 1 && (
                <div className="w-full h-24 mb-6 rounded-xl border border-white/5 bg-white/5 flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                  <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Advertisement Space (Premium is Ad-Free)</span>
                </div>
              )}

              <Card className="glass-panel hover:border-white/20 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/10" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white text-base">{post.authorName}</span>
                          {post.authorRole === 'broker' && (
                            <Badge variant="outline" className="border-accent text-accent bg-accent/10 px-1.5 py-0 text-[10px] uppercase tracking-wider flex items-center gap-1">
                              <Shield size={10} /> Verified Broker
                            </Badge>
                          )}
                          {i === 0 && (
                            <Badge className="bg-destructive text-white px-1.5 py-0 text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1">
                              <Radio size={10} /> Live
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">
                          {formatDistanceToNow(new Date(post.createdAt))} ago
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-foreground/90 text-base leading-relaxed mb-4 whitespace-pre-wrap">
                    {post.content}
                  </p>
                  
                  {post.ticker && (
                    <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/30 font-mono text-sm px-3 py-1 cursor-pointer hover:bg-primary/20 transition-colors">
                      ${post.ticker}
                    </Badge>
                  )}

                  <div className="flex items-center gap-8 pt-4 border-t border-white/5 mt-2">
                    <button 
                      onClick={() => likePost.mutate({ postId: post.id })}
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${post.isLiked ? 'text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-muted-foreground hover:text-white'}`}
                    >
                      <Heart size={18} fill={post.isLiked ? "currentColor" : "none"} /> 
                      <span className="font-mono">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors">
                      <MessageSquare size={18} /> 
                      <span className="font-mono">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors ml-auto">
                      <Share2 size={18} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <Card className="glass-panel border-accent/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent pointer-events-none" />
          <CardHeader>
            <div className="flex items-center gap-2 text-accent">
              <Sparkles size={20} className="animate-pulse" />
              <h3 className="font-display font-semibold text-lg tracking-wide">AI Market Pulse</h3>
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-4">
              <p className="text-sm text-foreground/80 leading-relaxed">
                Proprietary AI models detect unusually high accumulation in the <span className="text-white font-semibold">Renewable Energy</span> sector across 4 dark pools.
              </p>
              <div className="p-3 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">CONFIDENCE</span>
                <span className="text-success font-bold font-mono text-lg">94.2%</span>
              </div>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-lg shadow-accent/20">
                View Premium Insights
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader className="pb-3 border-b border-white/5">
            <h3 className="font-display font-semibold text-lg tracking-wide flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" /> Trending Tickers
            </h3>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {[
              { sym: "NVDA", name: "NVIDIA Corp", change: "+4.24%", up: true, vol: "41M" },
              { sym: "TSLA", name: "Tesla Inc", change: "+2.18%", up: true, vol: "89M" },
              { sym: "AAPL", name: "Apple Inc", change: "-1.42%", up: false, vol: "52M" },
              { sym: "MSFT", name: "Microsoft", change: "+0.81%", up: true, vol: "21M" },
            ].map(t => (
              <div key={t.sym} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary border border-white/5 flex items-center justify-center font-bold text-sm text-white">
                    {t.sym.substring(0, 2)}
                  </div>
                  <div>
                    <span className="font-bold text-white block leading-none mb-1">{t.sym}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{t.name}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={cn("block font-mono text-sm font-bold", t.up ? "text-success" : "text-destructive")}>
                    {t.change}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono">VOL {t.vol}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
