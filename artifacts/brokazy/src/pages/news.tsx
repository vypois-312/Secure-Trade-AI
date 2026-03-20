import { useGetNews } from "@workspace/api-client-react"
import { Card, CardContent, Badge, Button } from "@/components/ui"
import { Newspaper, Clock, TrendingUp, TrendingDown, Minus } from "lucide-react"

export default function NewsPage() {
  const { data } = useGetNews({ category: 'all' })

  // Mock data if API is empty
  const articles = data?.articles || [
    { id: 1, title: "Federal Reserve Signals Potential Rate Cut in Q3", summary: "Inflation data cools more than expected, prompting markets to price in an aggressive rate cutting cycle starting September.", category: "macro", source: "Financial Times", sentiment: "bullish", relatedTickers: ["SPY", "QQQ"], publishedAt: new Date().toISOString() },
    { id: 2, title: "Tech Sector Faces Regulatory Headwinds in Europe", summary: "New data privacy laws could cost major tech firms billions in compliance and potential fines, analysts warn.", category: "stocks", source: "Bloomberg", sentiment: "bearish", relatedTickers: ["AAPL", "GOOGL"], publishedAt: new Date(Date.now() - 7200000).toISOString() },
    { id: 3, title: "Uranium ETFs Surge on Energy Grid Demands", summary: "The push for clean, reliable baseload power to support AI data centers is driving unprecedented demand in the uranium sector.", category: "etf", source: "Reuters", sentiment: "bullish", relatedTickers: ["URA"], publishedAt: new Date(Date.now() - 14400000).toISOString() },
  ]

  const getSentimentIcon = (sentiment: string) => {
    if (sentiment === 'bullish') return <TrendingUp size={14} className="text-success" />
    if (sentiment === 'bearish') return <TrendingDown size={14} className="text-destructive" />
    return <Minus size={14} className="text-muted-foreground" />
  }

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
          <Newspaper className="text-primary" size={32} />
          Global Market Intelligence
        </h1>
        <p className="text-muted-foreground">Real-time financial news, macroeconomic updates, and sector analysis.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Stocks', 'Crypto', 'ETF', 'Macro', 'Earnings', 'IPO'].map(cat => (
          <Button key={cat} variant="outline" className="bg-white/5 border-white/10 hover:bg-primary/20 hover:text-primary rounded-full px-6">
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Article */}
        <Card className="lg:col-span-2 glass-panel overflow-hidden border-primary/30 relative min-h-[400px] flex flex-col justify-end">
          <img src={`${import.meta.env.BASE_URL}images/hero-news.png`} alt="News Hero" className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <CardContent className="relative z-10 p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-primary text-white font-bold tracking-widest uppercase">Macro</Badge>
              <span className="text-sm font-mono text-muted-foreground flex items-center gap-1"><Clock size={14}/> 1H AGO</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
              Global Equities Rally as AI Infrastructure Investment Surpasses $1 Trillion
            </h2>
            <p className="text-lg text-foreground/80 max-w-3xl">
              Major sovereign wealth funds and institutional players are aggressively rotating capital into next-generation digital infrastructure, setting off a massive secular bull market.
            </p>
          </CardContent>
        </Card>

        {/* Sidebar Feed */}
        <div className="space-y-4 flex flex-col">
          {articles.map((article: any) => (
            <Card key={article.id} className="glass-panel flex-1 hover:bg-white/5 transition-colors cursor-pointer group">
              <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">{article.source}</span>
                    <Badge variant="outline" className="border-white/10 bg-black/40 flex items-center gap-1 py-0 px-2">
                      {getSentimentIcon(article.sentiment)}
                      <span className="capitalize text-[10px]">{article.sentiment}</span>
                    </Badge>
                  </div>
                  <h3 className="font-bold text-white text-lg leading-snug group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                </div>
                
                <div className="flex items-center gap-2 mt-auto">
                  {article.relatedTickers.map((t: string) => (
                    <span key={t} className="text-xs font-mono bg-white/10 text-white px-2 py-0.5 rounded border border-white/10">
                      ${t}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
