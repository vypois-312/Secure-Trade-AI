import { useState } from "react"
import { useGetMarketData, useGetTradingOrders, useCreateTradingOrder } from "@workspace/api-client-react"
import { Card, CardHeader, CardContent, Button, Input, Label, Badge } from "@/components/ui"
import { ArrowUpRight, ArrowDownRight, Activity, Crosshair } from "lucide-react"

export default function TradingPage() {
  const { data: marketData } = useGetMarketData()
  const { data: ordersData, refetch } = useGetTradingOrders()
  const createOrder = useCreateTradingOrder()

  const [symbol, setSymbol] = useState("")
  const [orderType, setOrderType] = useState<"buy"|"sell">("buy")
  const [quantity, setQuantity] = useState("")
  const [stopLoss, setStopLoss] = useState("")
  const [broker, setBroker] = useState("TD Ameritrade")

  const market = marketData?.data || [
    { symbol: "AAPL", price: 175.43, change: 1.2, changePercent: 0.68, volume: 45000000 },
    { symbol: "MSFT", price: 338.11, change: -2.4, changePercent: -0.70, volume: 22000000 },
    { symbol: "NVDA", price: 462.99, change: 15.2, changePercent: 3.40, volume: 65000000 },
    { symbol: "TSLA", price: 215.49, change: -5.1, changePercent: -2.30, volume: 110000000 },
  ]

  const positions = ordersData?.positions || []

  const handleTrade = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!symbol || !quantity || !stopLoss) return

    try {
      await createOrder.mutateAsync({
        data: {
          symbol: symbol.toUpperCase(),
          orderType,
          orderMode: "market",
          quantity: Number(quantity),
          stopLoss: Number(stopLoss),
          brokerFirm: broker
        }
      })
      setSymbol("")
      setQuantity("")
      setStopLoss("")
      refetch()
      alert("Order placed successfully")
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-20">
      
      {/* Left Col: Market Data & Positions */}
      <div className="xl:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="text-primary" />
              <h3 className="font-display font-semibold text-lg">Market Overview</h3>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-black/20">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Symbol</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">24h Change</th>
                    <th className="px-4 py-3 rounded-tr-lg">Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {market.map((item) => (
                    <tr key={item.symbol} className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors" onClick={() => setSymbol(item.symbol)}>
                      <td className="px-4 py-4 font-bold text-white">{item.symbol}</td>
                      <td className="px-4 py-4">${item.price.toFixed(2)}</td>
                      <td className={`px-4 py-4 font-medium flex items-center gap-1 ${item.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                        {item.change >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {Math.abs(item.changePercent).toFixed(2)}%
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{(item.volume / 1000000).toFixed(1)}M</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {positions.length > 0 && (
          <Card>
            <CardHeader>
              <h3 className="font-display font-semibold text-lg">Active Positions</h3>
            </CardHeader>
            <CardContent>
              {/* Positions table would go here - simplified for demo */}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right Col: Order Entry */}
      <div>
        <Card className="sticky top-24 border-primary/20 shadow-[0_0_30px_rgba(59,130,246,0.1)]">
          <CardHeader className="border-b border-white/10 pb-4">
            <h3 className="font-display font-semibold text-xl">Place Order</h3>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleTrade} className="space-y-5">
              
              <div className="flex gap-2 p-1 bg-black/30 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setOrderType("buy")}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${orderType === 'buy' ? 'bg-success text-white' : 'text-muted-foreground hover:text-white'}`}
                >
                  BUY
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("sell")}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${orderType === 'sell' ? 'bg-destructive text-white' : 'text-muted-foreground hover:text-white'}`}
                >
                  SELL
                </button>
              </div>

              <div className="space-y-2">
                <Label>Symbol</Label>
                <Input 
                  placeholder="e.g. AAPL" 
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  className="font-mono uppercase text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label>Quantity (Shares)</Label>
                <Input 
                  type="number" 
                  placeholder="0" 
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <div className="space-y-2 relative">
                <Label className="flex justify-between">
                  <span>Stop Loss Price</span>
                  <span className="text-destructive text-xs font-bold uppercase">Required</span>
                </Label>
                <div className="relative">
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    className="pl-8 border-destructive/50 focus-visible:ring-destructive"
                  />
                  <Crosshair className="absolute left-2.5 top-3.5 text-muted-foreground" size={16} />
                </div>
                <p className="text-[10px] text-muted-foreground">Brokazy mandates a stop-loss on all un-insured free trades to protect user capital.</p>
              </div>

              <div className="space-y-2">
                <Label>Route via Broker</Label>
                <select 
                  className="w-full h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-primary outline-none"
                  value={broker}
                  onChange={(e) => setBroker(e.target.value)}
                >
                  <option value="TD Ameritrade">TD Ameritrade</option>
                  <option value="Fidelity">Fidelity</option>
                  <option value="Interactive Brokers">Interactive Brokers</option>
                </select>
              </div>

              <Button 
                type="submit" 
                className="w-full mt-4 h-14 text-lg"
                variant={orderType === 'buy' ? 'default' : 'destructive'}
                disabled={!symbol || !quantity || !stopLoss || createOrder.isPending}
              >
                {createOrder.isPending ? "Processing..." : `Submit ${orderType.toUpperCase()} Order`}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}
