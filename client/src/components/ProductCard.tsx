import { type Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCart((state) => state.addToCart);
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} is now in your cart.`,
      duration: 2000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 bg-card">
        <div className="aspect-[4/3] overflow-hidden relative group">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button 
              onClick={handleAddToCart}
              className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            >
              Quick Add
            </Button>
          </div>
        </div>
        <CardHeader className="p-4 pb-0">
          <div className="flex justify-between items-start">
            <h3 className="font-display font-bold text-lg text-foreground line-clamp-1">{product.name}</h3>
            <span className="font-mono font-semibold text-primary">
              ${(product.price / 100).toFixed(2)}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
          <div className="mt-2 text-xs font-medium text-secondary-foreground/70 uppercase tracking-wider">
            {product.category}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button 
            onClick={handleAddToCart} 
            className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-semibold"
            disabled={!product.available}
          >
            {product.available ? (
              <>
                <Plus className="mr-2 h-4 w-4" /> Add to Order
              </>
            ) : (
              "Sold Out"
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
