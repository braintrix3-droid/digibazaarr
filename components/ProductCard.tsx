import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  featured?: boolean;
  discount?: string;
  period?: string;
  alertText?: string;
}

const ProductCard = ({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  category,
  rating,
  featured = false,
  discount,
  period,
  alertText,
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id,
      name,
      description,
      price,
      originalPrice,
      image,
      category,
      rating,
      featured,
      detailedDescription: description,
      features: [],
      period,
      discount,
    });
    toast.success(`${name} added to cart!`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id,
      name,
      description,
      price,
      originalPrice,
      image,
      category,
      rating,
      featured,
      detailedDescription: description,
      features: [],
      period,
      discount,
    });
    navigate('/checkout');
  };

  return (
    <Card className="group overflow-hidden glass-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border/30">
      <Link to={`/product/${id}`}>
        <div className="relative overflow-hidden h-36 bg-gradient-to-br from-[#0D0F1A] to-[#1E2233] rounded-lg">
          <img
            src={image}
            alt={`${name} - Premium tool access with discount`}
            loading="lazy"
            className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg";
            }}
          />
          {featured && (
            <Badge className="absolute top-2 left-2 bg-gradient-cta border-0 text-xs px-1.5 py-0.5">
              Featured
            </Badge>
          )}
          {discount && (
            <Badge className="absolute top-2 right-2 bg-destructive border-0 text-xs px-1.5 py-0.5">
              {discount}
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-3">
        <Badge variant="secondary" className="mb-1.5 text-xs px-1.5 py-0.5">
          {category}
        </Badge>
        <Link to={`/product/${id}`}>
          <h3 className="font-semibold text-sm mb-1.5 line-clamp-1 group-hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
          {description}
        </p>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="ml-1.5 text-xs text-muted-foreground">
            {rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 mb-2 flex-wrap">
          <span className="text-lg font-bold text-primary">₹{price}</span>
          {originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{originalPrice}
            </span>
          )}
          {period && (
            <span className="text-xs text-muted-foreground">{period}</span>
          )}
        </div>

        <div className="neon-alert">
          <span className="alert-icon">🔗</span>
          <span className="alert-text">
            {alertText || "Get Access on Your Email."}
          </span>
        </div>



      </CardContent>

      <CardFooter className="p-3 pt-0 flex-col gap-2">
        <Button 
          size="sm"
          className="w-full bg-gradient-cta hover:shadow-glow-cta transition-all text-xs"
          onClick={handleBuyNow}
        >
          <ShoppingCart className="h-3 w-3 mr-1" />
          Buy Now
        </Button>
        <div className="flex gap-2 w-full">
          <Button 
            size="sm"
            variant="outline"
            className="flex-1 glass-card text-xs"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
          <Link to={`/product/${id}`} className="flex-1">
            <Button size="sm" variant="outline" className="w-full glass-card text-xs">
              Details
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
