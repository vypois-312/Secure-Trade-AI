import { useState } from "react"
import { useGetWalletBalance, useGetTransactions, useDepositFunds, useWithdrawFunds } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Input, Badge, Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui"
import { Wallet, ArrowDownToLine, ArrowUpFromLine, History, Crown, AlertCircle, CheckCircle2 } from "lucide-react"

export default function WalletPage() {
  const { data: balanceData, refetch: refetchBalance } = useGetWalletBalance()
  const { data: txData, refetch: refetchTx } = useGetTransactions()
  const deposit = useDepositFunds()
  
  const [isDepositOpen, setIsDepositOpen] = useState(false)
  const [amount, setAmount] = useState("")

  const stats = {
    balance: balanceData?.balance ?? 45250,
    investedAmount: balanceData?.investedAmount ?? 12000,
    availableBalance: balanceData?.availableBalance ?? 33250,
    pendingDeposits: balanceData?.pendingDeposits ?? 0,
    totalEarnings: balanceData?.totalEarnings ?? 3240,
    offsetAccumulated: balanceData?.offsetAccumulated ?? 8450,
    offsetPercent: balanceData?.offsetPercent ?? 20,
  }
  const transactions = txData?.transactions || []

  const handleDeposit = async () => {
    if (!amount) return
    try {
      await deposit.mutateAsync({
        data: { amount: Number(amount), paymentMethod: 'card' }
      })
      setIsDepositOpen(false)
      setAmount("")
      refetchBalance()
      refetchTx()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-8 pb-20 max-w-5xl mx-auto">
      <h1 className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-3">
        <Wallet className="text-primary" size={32} />
        Financial Center
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Balance */}
        <Card className="glass-panel bg-gradient-to-br from-card to-secondary overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          <CardContent className="p-8 relative z-10">
            <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-2">Total Net Balance</p>
            <h2 className="text-5xl font-mono font-bold text-white mb-8 tracking-tighter">
              ${stats.balance.toLocaleString('en-US', {minimumFractionDigits: 2})}
            </h2>
            
            <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-black/30 rounded-xl border border-white/5">
              <div>
                <p className="text-xs text-muted-foreground uppercase mb-1">Available to Trade</p>
                <p className="text-xl font-mono font-bold text-white">${stats.availableBalance.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase mb-1">Invested in Safe Market</p>
                <p className="text-xl font-mono font-bold text-primary">${stats.investedAmount.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setIsDepositOpen(true)} className="flex-1 bg-white text-black hover:bg-white/90 font-bold h-12 shadow-lg">
                <ArrowDownToLine size={18} className="mr-2" /> Deposit
              </Button>
              <Button variant="outline" className="flex-1 border-white/20 text-white hover:bg-white/10 font-bold h-12">
                <ArrowUpFromLine size={18} className="mr-2" /> Withdraw
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 20% Mandatory Offset Fund Card */}
        <Card className="border border-accent/40 bg-gradient-to-b from-accent/10 to-black relative overflow-hidden shadow-[0_0_30px_rgba(251,191,36,0.1)]">
          <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
            <Crown size={120} className="text-accent" />
          </div>
          <CardContent className="p-8 relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 text-accent mb-4">
              <Crown size={24} className="glow-accent" />
              <h3 className="font-display font-bold text-xl uppercase tracking-widest">Surplus Offset Fund</h3>
            </div>
            
            <h2 className="text-4xl font-mono font-bold text-white mb-4">
              ${stats.offsetAccumulated.toLocaleString('en-US', {minimumFractionDigits: 2})}
            </h2>
            
            <p className="text-sm text-foreground/80 leading-relaxed flex-1">
              This fund represents the <strong>20% mandatory offset</strong> automatically allocated from all your transactions across the ecosystem. 
              These funds act as your absolute safety net and premium purchasing power.
            </p>

            <div className="mt-6 p-4 bg-black/50 border border-accent/20 rounded-xl flex items-start gap-3">
              <AlertCircle size={18} className="text-accent mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground font-mono">
                Offset funds can be utilized in the Affiliate Shop or for covering Premium Broker subscriptions without touching your main balance.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card className="glass-panel">
        <CardHeader className="border-b border-white/5 pb-4">
          <h3 className="font-display font-semibold text-lg flex items-center gap-2">
            <History size={18} className="text-primary" /> Transaction History
          </h3>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {transactions.map((tx: any) => (
              <div key={tx.id} className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'deposit' ? 'bg-success/20 text-success' :
                    tx.type === 'withdrawal' ? 'bg-destructive/20 text-destructive' :
                    tx.type === 'investment' ? 'bg-primary/20 text-primary' :
                    'bg-accent/20 text-accent'
                  }`}>
                    {tx.type === 'deposit' ? <ArrowDownToLine size={18} /> :
                     tx.type === 'withdrawal' ? <ArrowUpFromLine size={18} /> :
                     tx.type === 'investment' ? <Activity size={18} /> :
                     <Crown size={18} />}
                  </div>
                  <div>
                    <p className="font-semibold text-white capitalize">{tx.type.replace('_', ' ')}</p>
                    <p className="text-xs text-muted-foreground">{tx.description}</p>
                    <p className="text-[10px] text-muted-foreground font-mono mt-1">{new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-mono font-bold text-lg ${tx.type === 'deposit' ? 'text-success' : 'text-white'}`}>
                    {tx.type === 'deposit' ? '+' : '-'}${tx.amount}
                  </p>
                  {tx.offsetAmount > 0 && (
                    <p className="text-xs font-mono text-accent mt-1">Offset +${tx.offsetAmount}</p>
                  )}
                </div>
              </div>
            ))}
            {transactions.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">No recent transactions</div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
        <DialogContent className="bg-card border-white/10 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-display text-white">Deposit Funds</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-3">
              <label className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Amount (USD)</label>
              <Input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 bg-black/40 border-white/10 text-xl font-mono font-bold text-white"
                placeholder="0.00"
              />
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              {[100, 500, 1000, 5000].map(val => (
                <Button 
                  key={val} 
                  variant="outline" 
                  className="bg-white/5 border-white/10 font-mono text-xs hover:bg-primary/20 hover:text-primary hover:border-primary/50"
                  onClick={() => setAmount(val.toString())}
                >
                  ${val}
                </Button>
              ))}
            </div>

            <Button 
              onClick={handleDeposit} 
              disabled={!amount || deposit.isPending}
              className="w-full h-12 font-bold bg-white text-black hover:bg-white/90"
            >
              {deposit.isPending ? "Processing..." : "Confirm Deposit"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
