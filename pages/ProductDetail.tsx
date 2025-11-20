import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ShoppingCart, Star, Check, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product);
      navigate('/checkout');
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link to="/store">
            <Button>Back to Store</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 orb-blue animate-float opacity-50 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 orb-purple animate-float-delayed opacity-40 blur-3xl" />
      </div>

      <Navbar />

      <div className="pt-24 pb-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Link
            to="/store"
            className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 sm:mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Store
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Product Image */}
            <div className="w-full space-y-4">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-[#0D0F1A] to-[#1E2233]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-3"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg";
                  }}
                />
                {product.featured && (
                  <Badge className="absolute top-4 left-4 bg-gradient-cta border-0 shadow-glow-cta">
                    Featured
                  </Badge>
                )}
                {product.discount && (
                  <Badge className="absolute top-4 right-4 bg-destructive border-0 text-lg">
                    {product.discount}
                  </Badge>
                )}
              </div>


            <h2 className="text-xl font-bold mb-3">⭐ Tool of the Month : <span className="bg-clip-text text-transparent bg-gradient-hero">ADOBE CREATIVE CLOUD</span></h2>
            <div className="rounded-xl p-4 glass-card border border-white/10 flex flex-col md:flex-row items-center gap-4">
              <iframe 
                className="w-full aspect-video"
                src="https://youtu.be/L1Uxzgi_GS8?si=aGSsXeok34XEhVRX"
                title="Tool Demo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

              {/* How to Use Access */}
              <Card className="glass-card p-4 sm:p-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                <h3 className="text-lg sm:text-xl font-bold mb-4">How to Get Your Access</h3>
                
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex gap-3 items-start group hover:translate-x-1 transition-transform">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-sm">
                      1
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Add to Cart</h4>
                      <p className="text-sm text-muted-foreground">
                        Add the products you want to your cart
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-3 items-start group hover:translate-x-1 transition-transform">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-sm">
                      2
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Complete Payment</h4>
                      <p className="text-sm text-muted-foreground">
                        Checkout and pay the total amount(via QR or upi)
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-3 items-start group hover:translate-x-1 transition-transform">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-sm">
                      3
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Share Payment Screenshot</h4>
                      <p className="text-sm text-muted-foreground">
                        Send screenshot on WhatsApp Chat Support along with your registered email ID
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="flex gap-3 items-start group hover:translate-x-1 transition-transform">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-cta flex items-center justify-center text-white font-bold text-sm">
                      4
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Get Access in 3 Minutes</h4>
                      <p className="text-sm text-muted-foreground">
                        Receive your access credentials instantly from the Whatsapp Chat Support.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Product Info */}
            <div className="w-full space-y-4 sm:space-y-6">
              <div>
                <Badge variant="secondary" className="mb-3">
                  {product.category}
                </Badge>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">{product.name}</h1>
                
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-muted-foreground">
                    {product.rating.toFixed(1)} out of 5
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-2 sm:gap-3 mb-6">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl sm:text-2xl text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  {product.period && (
                    <span className="text-base sm:text-xl text-muted-foreground">
                      {product.period}
                    </span>
                  )}
                </div>

                <p className="text-base sm:text-lg text-muted-foreground">
                  {product.detailedDescription}
                </p>
              </div>


              {/* Info Alert */}
              <div className="neon-alert">
                <span className="alert-icon">⚡</span>
                <span className="alert-text">{product.alertText}</span>
              </div>

              {/* Features */}
              <Card className="glass-card p-4 sm:p-6">
                <h3 className="font-semibold text-base sm:text-lg mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>


              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full bg-gradient-cta hover:shadow-glow-cta transition-all text-base sm:text-lg"
                  onClick={handleBuyNow}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Buy Now
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full glass-card text-base sm:text-lg"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 hover:border-[#25D366]/50 hover:shadow-lg hover:shadow-[#25D366]/20 transition-all"
                  asChild
                >
                  <a
                    href="https://wa.me/+919305607041"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Connect with Customer Support
                  </a>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">✓</div>
                  <p className="text-xs text-muted-foreground">Instant Access</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">✓</div>
                  <p className="text-xs text-muted-foreground">Secure Payment</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">✓</div>
                  <p className="text-xs text-muted-foreground">24/7 Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
