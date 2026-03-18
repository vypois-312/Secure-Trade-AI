import { Card, CardContent, Button, Badge } from "@/components/ui"
import { ShoppingBag, Star, ExternalLink, Zap } from "lucide-react"

export default function AffiliatePage() {
  const products = [
    { id: 1, name: "MacBook Pro M3 Max", provider: "Apple", price: 3499, category: "e-commerce", rating: 4.9, isLoanEligible: true },
    { id: 2, name: "Advanced Data Science Course", provider: "Coursera", price: 399, category: "edtech", rating: 4.8, isLoanEligible: false },
    { id: 3, name: "Tesla Model 3 Lease", provider: "Tesla", price: 499, category: "car", rating: 4.7, isLoanEligible: true },
    { id: 4, name: "Luxury Miami Condo Rent", provider: "Zillow", price: 4500, category: "real_estate", rating: 4.9, isLoanEligible: true },
  ]

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">Brokazy Shop</h1>
        <p className="text-muted-foreground">Spend your trading gains seamlessly across our partner network. Eligible items can be financed instantly with a Brokazy Loan.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {['All', 'E-commerce', 'EdTech', 'Cars', 'Real Estate', 'Delivery'].map(cat => (
          <Badge key={cat} variant={cat === 'All' ? 'default' : 'outline'} className="px-4 py-2 cursor-pointer text-sm whitespace-nowrap">
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <Card key={product.id} className="flex flex-col group hover:border-primary/30 transition-colors">
            <div className="h-48 bg-black/40 relative flex items-center justify-center border-b border-white/5">
              {/* Placeholder image */}
              <ShoppingBag size={48} className="text-muted-foreground/30" />
              <Badge variant="secondary" className="absolute top-3 left-3 capitalize">{product.category}</Badge>
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-bold text-white border border-white/10">
                {product.provider}
              </div>
            </div>
            
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white line-clamp-2">{product.name}</h3>
              </div>
              
              <div className="flex items-center gap-1 text-accent text-sm font-bold mb-4">
                <Star size={14} className="fill-accent" /> {product.rating}
              </div>

              <div className="mt-auto space-y-4">
                <p className="text-2xl font-bold text-white">${product.price}</p>
                
                {product.isLoanEligible && (
                  <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-lg text-primary text-xs font-semibold">
                    <Zap size={14} /> Eligible for Brokazy Loan
                  </div>
                )}
                
                <Button className="w-full gap-2">
                  Purchase <ExternalLink size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
