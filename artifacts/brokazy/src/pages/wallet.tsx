import { useState } from "react"
import { useGetWalletBalance, useGetTransactions, useDepositFunds, useWithdrawFunds } from "@workspace/api-client-react"
import { Card, CardContent, CardHeader, Button, Input, Modal, Badge } from "@/components/ui"
import { Wallet as WalletIcon, ArrowDownToLine, ArrowUpFromLine, ShieldCheck, DollarSign, History } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { format } from "date-fns"

export default function WalletPage() {
  const { data: balanceData, refetch: refetchBalance } = useGetWalletBalance()
  const { data: txData, refetch: refetchTx } = useGetTransactions()
  const deposit = useDepositFunds()
  const withdraw = useWithdrawFunds()

  const [depositOpen, setDepositOpen] = useState(false)
  const [withdrawOpen, setWithdrawOpen] = useState(false)
  const [amount, setAmount] = useState("")

  const balance = balanceData || { balance: 45250, investedAmount: 12000, availableBalance: 33250, pendingDeposits: 0, totalEarnings: 4200 }
  const transactions = txData?.transactions || [
    { id: 1, type: "investment", amount: -5000, description: "Safe Market Invest (AAPL)", status: "completed", createdAt: new Date().toISOString() },
    { id: 2, type: "insurance_fee", amount: -150, description: "3% Protection Fee", status: "completed", createdAt: new Date().toISOString() },
    { id: 3, type: "deposit", amount: 10000, description: "Bank Transfer", status: "completed", createdAt: new Date(Date.now() - 86400000).toISOString() },
  ]

  const handleDeposit = async () => {
    if (!amount) return
    try {
      await deposit.mutateAsync({ data: { amount: Number(amount), paymentMethod: "bank_transfer" } })
      setDepositOpen(false)
      setAmount("")
      refetchBalance()
      refetchTx()
    } catch (e) { console.error(e) }
  }

  const getTxIcon = (type: string) => {
    switch(type) {
      case 'deposit': return <ArrowDownToLine className="text-success" />
      case 'withdrawal': return <ArrowUpFromLine className="text-destructive" />
      case 'investment': return <ShieldCheck className="text-primary" />
      case 'insurance_fee': return <ShieldCheck className="text-accent" />
      default: return <DollarSign className="text-muted-foreground" />
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <h1 className="text-3xl font-display font-bold text-white">Wallet & Portfolio</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Balance */}
        <Card className="md:col-span-2 bg-gradient-to-br from-primary/20 via-black to-black border-primary/20">
          <CardContent className="p-8">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-primary mb-1 uppercase tracking-widest">Total Balance</p>
                <h2 className="text-5xl font-display font-bold text-white mb-2">{formatCurrency(balance.balance)}</h2>
                <p className="text-sm text-muted-foreground">Available to trade: <span className="text-white font-medium">{formatCurrency(balance.availableBalance)}</span></p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                <WalletIcon size={32} className="text-primary" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Safely Invested</p>
                <p className="text-xl font-semibold text-white">{formatCurrency(balance.investedAmount)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">All-time Earnings</p>
                <p className="text-xl font-semibold text-success">+{formatCurrency(balance.totalEarnings)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card className="flex flex-col justify-center gap-4 p-6">
          <Button size="lg" className="w-full text-lg" onClick={() => setDepositOpen(true)}>
            <ArrowDownToLine className="mr-2" /> Deposit Funds
          </Button>
          <Button size="lg" variant="outline" className="w-full text-lg" onClick={() => setWithdrawOpen(true)}>
            <ArrowUpFromLine className="mr-2" /> Withdraw
          </Button>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row justify-between items-center border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <History className="text-muted-foreground" />
            <h3 className="font-display font-semibold text-lg">Transaction History</h3>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 sm:p-6 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center">
                    {getTxIcon(tx.type)}
                  </div>
                  <div>
                    <p className="font-medium text-white">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(tx.createdAt), 'MMM dd, yyyy • h:mm a')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${tx.amount > 0 ? 'text-success' : 'text-white'}`}>
                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                  </p>
                  <Badge variant="outline" className="mt-1 text-[10px] capitalize">{tx.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={depositOpen} onClose={() => setDepositOpen(false)} title="Deposit Funds">
        <div className="space-y-4">
          <Input type="number" placeholder="Amount USD" value={amount} onChange={e => setAmount(e.target.value)} />
          <Button className="w-full" onClick={handleDeposit} disabled={!amount || deposit.isPending}>
            {deposit.isPending ? "Processing..." : "Confirm Deposit"}
          </Button>
        </div>
      </Modal>

      <Modal isOpen={withdrawOpen} onClose={() => setWithdrawOpen(false)} title="Withdraw Funds">
        <div className="space-y-4">
          <Input type="number" placeholder="Amount USD" value={amount} onChange={e => setAmount(e.target.value)} />
          <Input placeholder="Destination Account / Bank" />
          <Button className="w-full" onClick={() => setWithdrawOpen(false)}>
            Request Withdrawal
          </Button>
        </div>
      </Modal>
    </div>
  )
}
