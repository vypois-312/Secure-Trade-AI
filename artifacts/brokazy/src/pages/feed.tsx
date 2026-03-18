import { useState } from "react"
import { useGetFeedPosts, useCreatePost, useLikePost, type Post } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Input, Badge } from "@/components/ui"
import { formatDistanceToNow } from "date-fns"
import { MessageSquare, Heart, Share2, TrendingUp, Sparkles, Image as ImageIcon } from "lucide-react"

export default function FeedPage() {
  const { data: feedData, refetch } = useGetFeedPosts()
  const createPost = useCreatePost()
  const likePost = useLikePost()
  
  const [content, setContent] = useState("")

  // Mock posts if API empty
  const posts = feedData?.posts || [
    {
      id: 1, authorName: "Sarah Broker", authorRole: "broker", content: "AI indicators are showing massive accumulation in semi-conductors. Might be setting up for a breakout next week. 🚀",
      likes: 124, comments: 18, isLiked: false, createdAt: new Date().toISOString(), ticker: "NVDA"
    },
    {
      id: 2, authorName: "Alex Investor", authorRole: "user", content: "Just locked in my guaranteed return from the marketplace. The insurance fee is absolutely worth the peace of mind. Highly recommend the tech sector recommendations right now.",
      likes: 56, comments: 4, isLiked: true, createdAt: new Date(Date.now() - 3600000).toISOString()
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      <div className="lg:col-span-2 space-y-6">
        
        {/* Create Post */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex-shrink-0" />
              <textarea 
                className="flex-1 bg-transparent border-none outline-none resize-none text-foreground placeholder:text-muted-foreground min-h-[60px]"
                placeholder="Share your investment thoughts..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/10">
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><ImageIcon size={18} /></Button>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><TrendingUp size={18} /></Button>
              </div>
              <Button 
                onClick={handlePost} 
                disabled={!content || createPost.isPending}
                className="rounded-full px-6"
              >
                Post
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Feed */}
        <div className="space-y-4">
          {posts.map(post => (
            <Card key={post.id} className="hover:border-white/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{post.authorName}</span>
                        {post.authorRole === 'broker' && (
                          <Badge variant="premium" className="px-1.5 py-0 text-[10px] uppercase tracking-wider">Broker</Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(post.createdAt))} ago
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-foreground text-sm sm:text-base leading-relaxed mb-4">
                  {post.content}
                </p>
                
                {post.ticker && (
                  <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
                    ${post.ticker}
                  </Badge>
                )}

                <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                  <button 
                    onClick={() => likePost.mutate({ postId: post.id })}
                    className={`flex items-center gap-2 text-sm transition-colors ${post.isLiked ? 'text-destructive' : 'text-muted-foreground hover:text-white'}`}
                  >
                    <Heart size={18} fill={post.isLiked ? "currentColor" : "none"} /> 
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors">
                    <MessageSquare size={18} /> 
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors ml-auto">
                    <Share2 size={18} />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <Card className="bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
          <CardHeader>
            <div className="flex items-center gap-2 text-accent">
              <Sparkles size={20} />
              <h3 className="font-display font-semibold text-lg">AI Market Pulse</h3>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Our AI models detect unusually high accumulation in the renewable energy sector. Consider reviewing premium recommendations.</p>
            <Button variant="premium" className="w-full">View Insights</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-display font-semibold text-lg">Trending Tickers</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { sym: "NVDA", change: "+4.2%", up: true },
              { sym: "TSLA", change: "+2.1%", up: true },
              { sym: "AAPL", change: "-1.4%", up: false },
              { sym: "MSFT", change: "+0.8%", up: true },
            ].map(t => (
              <div key={t.sym} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center font-bold text-xs">
                    {t.sym.charAt(0)}
                  </div>
                  <span className="font-medium">{t.sym}</span>
                </div>
                <span className={t.up ? "text-success" : "text-destructive"}>{t.change}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
