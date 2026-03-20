import { useGetAffiliateProducts } from "@workspace/api-client-react"
import { Card, CardContent, Badge, Button } from "@/components/ui"
import { ShoppingBag, Star, ExternalLink, Percent } from "lucide-react"

export default function AffiliatePage() {
  const { data } = useGetAffiliateProducts()
  
  const products = data?.products || [
    { id: 1, name: "Tesla Model 3 Standard Range", category: "car", provider: "Tesla", price: 38990, isLoanEligible: true, rating: 4.8, reviewCount: 15420, commissionRate: 5 },
    { id: 2, name: "Manhattan Studio Apartment", category: "real_estate", provider: "Zillow", price: 2850, isLoanEligible: true, rating: 4.2, reviewCount: 312, commissionRate: 8 },
    { id: 3, name: "iPhone 16 Pro Max 256GB", category: "ecommerce", provider: "Apple", price: 1199, isLoanEligible: false, rating: 4.9, reviewCount: 2341, commissionRate: 3 },
  ]

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2 flex items-center gap-3">
          <ShoppingBag className="text-primary" size={32} />
          Partner Marketplace
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Use your 20% Mandatory Offset Fund to purchase premium goods and services. Or apply for a Brokazy Loan on eligible high-ticket items.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product: any) => (
          <Card key={product.id} className="glass-panel overflow-hidden group">
            <div className="h-48 bg-secondary border-b border-white/5 relative flex items-center justify-center">
               <div className="absolute top-4 left-4">
                 <Badge className="bg-black/60 backdrop-blur-md text-white border-white/10 uppercase tracking-widest text-[10px]">
                   {product.provider}
                 </Badge>
               </div>
               <div className="absolute top-4 right-4">
                 <Badge className="bg-accent text-black font-bold flex items-center gap-1 shadow-lg shadow-accent/20">
                   <Percent size={12}/> {product.commissionRate}% Cashback
                 </Badge>
               </div>
               <ShoppingBag size={48} className="text-white/10" />
            </div>
            
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-white leading-tight">{product.name}</h3>
              </div>
              
              <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center text-accent"><Star size={14} className="fill-accent"/> <span className="ml-1 text-white font-bold">{product.rating}</span></div>
                <span>({product.reviewCount.toLocaleString()})</span>
              </div>

              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Price</p>
                  <p className="text-2xl font-mono font-bold text-white">${product.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 shadow-lg shadow-primary/20">
                  Buy via Partner <ExternalLink size={16} className="ml-2" />
                </Button>
                
                {product.isLoanEligible && (
                  <Button variant="outline" className="w-full border-accent/50 text-accent hover:bg-accent/10 h-12 font-bold tracking-wide">
                    Apply for Brokazy Loan
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
