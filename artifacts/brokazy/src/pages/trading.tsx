import { useState } from "react"
import { useGetMarketData, useCreateTradingOrder, useGetTradingOrders } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Input, Badge, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui"
import { LineChart as ChartIcon, Activity, TrendingUp, TrendingDown, Crosshair, AlertCircle, ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { ComposedChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

export default function TradingPage() {
  const { data: marketData } = useGetMarketData()
  const { data: orderData } = useGetTradingOrders()
  const createOrder = useCreateTradingOrder()

  const [orderForm, setOrderForm] = useState({
    symbol: "NVDA", orderType: "buy", orderMode: "market", quantity: "10", limitPrice: "", stopLoss: "", brokerFirm: "Interactive Brokers"
  })

  // Simulated candlestick data using a Bar chart trick
  const chartData = Array.from({length: 40}).map((_, i) => {
    const base = 800 + Math.random() * 100
    const open = base + Math.random() * 20 - 10
    const close = base + Math.random() * 20 - 10
    return {
      time: `10:${i < 10 ? '0'+i : i}`,
      open, close,
      high: Math.max(open, close) + Math.random() * 5,
      low: Math.min(open, close) - Math.random() * 5,
      // For simplified rendering: just plot the range
      range: [Math.min(open, close), Math.max(open, close)],
      isUp: close > open
    }
  })

  // Custom shape for candlestick body
  const CustomCandle = (props: any) => {
    const { x, y, width, height, isUp } = props;
    const color = isUp ? 'hsl(var(--success))' : 'hsl(var(--destructive))';
    return <rect x={x} y={y} width={width} height={Math.max(height, 2)} fill={color} rx={2} />;
  }

  const handleOrder = async () => {
    if (!orderForm.stopLoss) return // Enforced
    try {
      await createOrder.mutateAsync({
        data: {
          symbol: orderForm.symbol,
          orderType: orderForm.orderType as any,
          orderMode: orderForm.orderMode as any,
          quantity: Number(orderForm.quantity),
          limitPrice: Number(orderForm.limitPrice) || undefined,
          stopLoss: Number(orderForm.stopLoss),
          brokerFirm: orderForm.brokerFirm
        }
      })
      setOrderForm({...orderForm, quantity: "", limitPrice: "", stopLoss: ""})
    } catch (e) {
      console.error(e)
    }
  }

  const estPrice = 875.39 // Mock current price
  const totalValue = Number(orderForm.quantity || 0) * estPrice
  const offsetAmount = totalValue * 0.20

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-3 mb-4">
        <ChartIcon className="text-primary" size={28} />
        <h1 className="text-2xl font-display font-bold text-white">Trading Terminal</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Chart Area */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          <Card className="glass-panel border-white/5 bg-black/40">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-display font-bold text-white tracking-tight">{orderForm.symbol}</h2>
                <div className="flex flex-col">
                  <span className="text-2xl font-mono font-bold text-white">$875.39</span>
                  <span className="text-success text-sm font-mono flex items-center"><TrendingUp size={14} className="mr-1"/> +2.59%</span>
                </div>
              </div>
              <div className="flex gap-2">
                {['1D', '1W', '1M', '3M', '1Y'].map(t => (
                  <Button key={t} variant="ghost" size="sm" className="text-xs font-mono">{t}</Button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="h-[500px] p-0 px-2 pb-6">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{fontSize: 10, fontFamily: 'monospace'}} />
                  <YAxis domain={['auto', 'auto']} stroke="hsl(var(--muted-foreground))" tick={{fontSize: 10, fontFamily: 'monospace'}} orientation="right" />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#334155' }} />
                  {/* Simplified candlestick via Bar */}
                  <Bar dataKey="range" shape={<CustomCandle />} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-panel">
            <CardHeader>
              <h3 className="font-display font-semibold text-lg">Active Positions</h3>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead className="text-xs text-muted-foreground uppercase bg-white/5 font-mono">
                  <tr>
                    <th className="p-3 text-left">Symbol</th>
                    <th className="p-3 text-right">Qty</th>
                    <th className="p-3 text-right">Avg Cost</th>
                    <th className="p-3 text-right">Last</th>
                    <th className="p-3 text-right">Gain/Loss</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {(orderData?.positions || []).map((pos, i) => (
                    <tr key={i} className="hover:bg-white/5">
                      <td className="p-3 font-bold text-white">{pos.symbol}</td>
                      <td className="p-3 text-right">{pos.quantity}</td>
                      <td className="p-3 text-right">${pos.avgCost.toFixed(2)}</td>
                      <td className="p-3 text-right">${pos.currentPrice.toFixed(2)}</td>
                      <td className={`p-3 text-right font-bold ${pos.gainLoss >= 0 ? 'text-success' : 'text-destructive'}`}>
                        {pos.gainLoss >= 0 ? '+' : ''}{pos.gainLossPercent.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                  {(!orderData?.positions || orderData.positions.length === 0) && (
                    <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No active positions</td></tr>
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* Order Panel */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-6">
          <Card className="glass-panel border-t-4 border-t-primary shadow-2xl">
            <CardHeader className="pb-4">
              <h3 className="font-display font-bold text-xl uppercase tracking-widest text-center">Place Order</h3>
            </CardHeader>
            <CardContent className="space-y-5">
              
              <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
                <button 
                  className={cn("flex-1 py-2 text-sm font-bold rounded-md transition-colors", orderForm.orderType === 'buy' ? "bg-success text-white shadow-lg" : "text-muted-foreground")}
                  onClick={() => setOrderForm({...orderForm, orderType: 'buy'})}
                >BUY</button>
                <button 
                  className={cn("flex-1 py-2 text-sm font-bold rounded-md transition-colors", orderForm.orderType === 'sell' ? "bg-destructive text-white shadow-lg" : "text-muted-foreground")}
                  onClick={() => setOrderForm({...orderForm, orderType: 'sell'})}
                >SELL</button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-muted-foreground uppercase">Symbol</label>
                  <Input className="bg-black/40 font-mono text-lg font-bold border-white/10" value={orderForm.symbol} onChange={e=>setOrderForm({...orderForm, symbol: e.target.value.toUpperCase()})} />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-muted-foreground uppercase">Type</label>
                    <Select value={orderForm.orderMode} onValueChange={v => setOrderForm({...orderForm, orderMode: v})}>
                      <SelectTrigger className="bg-black/40 font-mono border-white/10"><SelectValue/></SelectTrigger>
                      <SelectContent className="bg-card border-white/10">
                        <SelectItem value="market">Market</SelectItem>
                        <SelectItem value="limit">Limit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-muted-foreground uppercase">Quantity</label>
                    <Input type="number" className="bg-black/40 font-mono border-white/10" value={orderForm.quantity} onChange={e=>setOrderForm({...orderForm, quantity: e.target.value})} />
                  </div>
                </div>

                {orderForm.orderMode === 'limit' && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-muted-foreground uppercase">Limit Price</label>
                    <Input type="number" className="bg-black/40 font-mono border-white/10" value={orderForm.limitPrice} onChange={e=>setOrderForm({...orderForm, limitPrice: e.target.value})} />
                  </div>
                )}

                <div className="space-y-1.5 relative">
                  <label className={cn("text-xs font-mono uppercase flex items-center gap-1", !orderForm.stopLoss ? "text-destructive" : "text-muted-foreground")}>
                    Stop Loss <span className="text-destructive">*</span>
                  </label>
                  <Input 
                    type="number" 
                    className={cn("bg-black/40 font-mono transition-colors", !orderForm.stopLoss ? "border-destructive/50 focus:ring-destructive/20" : "border-white/10")} 
                    value={orderForm.stopLoss} 
                    onChange={e=>setOrderForm({...orderForm, stopLoss: e.target.value})} 
                  />
                  {!orderForm.stopLoss && <p className="text-[10px] text-destructive absolute -bottom-4">Required for risk management.</p>}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <div className="flex justify-between items-center text-xs text-accent font-bold uppercase tracking-widest mb-1">
                    <span className="flex items-center gap-1"><Crosshair size={12}/> Offset Fund</span>
                    <span>20%</span>
                  </div>
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-muted-foreground text-xs">Allocation</span>
                    <span className="text-accent">+${offsetAmount.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm font-mono pt-2">
                  <span className="text-muted-foreground">Est. Total</span>
                  <span className="text-white font-bold text-lg">${totalValue.toFixed(2)}</span>
                </div>
              </div>

              <Button 
                onClick={handleOrder}
                disabled={!orderForm.stopLoss || !orderForm.quantity || createOrder.isPending}
                className={cn("w-full h-12 font-bold tracking-widest text-white shadow-xl", 
                  orderForm.orderType === 'buy' ? "bg-success hover:bg-success/90 shadow-success/20" : "bg-destructive hover:bg-destructive/90 shadow-destructive/20"
                )}
              >
                SUBMIT {orderForm.orderType.toUpperCase()}
              </Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
