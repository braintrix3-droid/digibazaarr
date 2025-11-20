import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, CreditCard, CheckCircle2, ShoppingCart, DollarSign, MessageSquare, Clock, QrCode, Copy, Check, AlertCircle, X, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import AnimatedBackground from "@/components/AnimatedBackground";
import qrImage from "@/assets/qr.jpg";
import { supabase } from "@/lib/supabaseClient";
import useAuth from "@/hooks/useAuth";
import { useSupabaseAuth } from "../contexts/SupabaseProvider";

// UPI ID - can be changed here
const UPI_ID = "6393313477@ibl";

// BINANCE ID - can be changed here
const BINANCE_ID = "1056314416";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const location = useLocation();
  const planData = location.state?.planData;

  const { user, loading } = useSupabaseAuth();
  if (loading) return <p className="pt-32 text-center text-lg">Loading...</p>;
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-xl font-semibold text-red-500 mb-3">Please login to continue checkout</h2>
        <a
          href="/auth"
          className="text-blue-500 underline text-lg"
        >
          Go to Login
        </a>
      </div>
    );
  }
  
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [upiCopied, setUpiCopied] = useState(false);
  const [binanceCopied, setBinanceCopied] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [dismissAlert, setDismissAlert] = useState(false);

  // Calculate total based on cart or plan data
  const calculatedTotal = planData ? planData.price : totalPrice;
  const hasItems = cart.length > 0 || planData;

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    setUpiCopied(true);
    toast.success("UPI ID copied to clipboard!");
    setTimeout(() => setUpiCopied(false), 2000);
  };

  const handleCopyBINANCE = () => {
    navigator.clipboard.writeText(BINANCE_ID);
    setBinanceCopied(true);
    toast.success("BINANCE ID copied to clipboard!");
    setTimeout(() => setBinanceCopied(false), 2000);
  };

const handlePlaceOrder = async (e: React.FormEvent) => {
  e.preventDefault();
  setShowPaymentModal(true);

  // Simulate payment processing
  setTimeout(async () => {
    const success = Math.random() > 0.1; // 90% success for demo
    setPaymentSuccess(success);
 
    if (success) {
      // Insert order into Supabase
      try {
        const userEmail = (document.getElementById("email") as HTMLInputElement)?.value;
        const firstName = (document.getElementById("firstName") as HTMLInputElement)?.value;
        const lastName = (document.getElementById("lastName") as HTMLInputElement)?.value;

        const orderItems = planData
          ? [{ name: planData.name, price: planData.price, quantity: 1 }]
          : cart.map((item) => ({
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            }));

        const { error } = await supabase.from("purchases").insert([
          {
            user_id: user.id,
            email: user.email,
            full_name: `${user.firstName} ${user.lastName}`,
            items: orderItems,
            total_amount: calculatedTotal,
            payment_method: showQR ? "UPI" : "Card",
            status: "success",
            created_at: new Date().toISOString(),
          },
        ]);

        if (error) {
          console.error("Supabase Insert Error:", error.message);
          toast.error("Failed to save order data!");
        } else {
          toast.success("Order saved to database!");
        }
      } catch (err) {
        console.error("Unexpected Error:", err);
      }

      setTimeout(() => {
        setShowPaymentModal(false);
        setOrderPlaced(true);
        toast.success("Order placed successfully!");
        setTimeout(() => {
          clearCart();
        }, 2000);
      }, 1500);
    }
  }, 2000);
};


  if (!hasItems && !orderPlaced) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Your cart is empty</h1>
            <Link to="/store">
              <Button className="bg-gradient-cta hover:shadow-glow-cta">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen relative">
        <AnimatedBackground />
        <Navbar />
        <div className="pt-24 pb-20 relative z-10">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="glass-card p-8 md:p-12 rounded-2xl animate-scale-in">
              <CheckCircle2 className="h-20 w-20 text-primary mx-auto mb-6 animate-pulse-glow" />
              <h1 className="text-4xl font-bold mb-4 text-center">Order Confirmed!</h1>
              <p className="text-muted-foreground mb-8 text-center">
                Thank you for your purchase. Follow the steps below to get your access.
              </p>

              <Card className="glass-card p-6 md:p-8 mb-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                <h2 className="text-2xl font-bold mb-6 text-center">How to Use Your Access</h2>
                
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-lg">
                      1
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <ShoppingCart className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">Add to Cart</h3>
                      </div>
                      <p className="text-muted-foreground">
                        Add the products you want to your cart and proceed to checkout.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-lg">
                      2
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">Complete Payment</h3>
                      </div>
                      <p className="text-muted-foreground">
                        Pay the total amount securely through our checkout process.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-lg">
                      3
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">Share Payment Screenshot</h3>
                      </div>
                      <p className="text-muted-foreground">
                        Send the payment screenshot via WhatsApp support along with your registered email ID.
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="flex gap-4 items-start group hover:translate-x-2 transition-transform">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-cta flex items-center justify-center text-white font-bold text-lg animate-pulse-glow">
                      4
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <h3 className="font-bold text-lg">Get Access in 3 Minutes</h3>
                      </div>
                      <p className="text-muted-foreground">
                        You'll receive your access credentials directly from the WhatsApp Chat Support.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://wa.me/+919305607041"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-gradient-hero hover:shadow-glow w-full sm:w-auto">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact WhatsApp Support
                  </Button>
                </a>
                <Link to="/store">
                  <Button variant="outline" className="glass-card w-full sm:w-auto">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isBulkOrder = cart.reduce((sum, item) => sum + item.quantity, 0) >= 3 || (planData && planData.name === "Private Access");

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      
      <div className="pt-24 pb-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/store"
            className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Store
          </Link>

          <h1 className="text-4xl font-bold mb-8">Checkout</h1>

          {/* Alert Card with breathing animation */}
          {!dismissAlert && (
            <Alert className="mb-6 sm:mb-8 glass-card border-primary/30 bg-gradient-to-r from-primary/10 to-[#00ffcc]/5 relative animate-pulse-glow mx-2 sm:mx-0">
              <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
              <AlertDescription className="text-sm sm:text-base ml-2 pr-8">
                💡 To know the full details of the package, connect with customer support before purchase.
              </AlertDescription>
              <button
                onClick={() => setDismissAlert(true)}
                className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Dismiss alert"
              >
                <X className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground hover:text-foreground" />
              </button>
            </Alert>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card p-6">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        required
                        className="glass-card"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        required
                        className="glass-card"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      value={user.email || ""}
                      type="email"
                      readOnly className="opacity-70"
                    />
                  </div>

                  <Separator className="my-6" />

                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Payment Information</h2>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowQR(!showQR)}
                      className="w-full bg-gradient-cta py-5"
                    >
                      {showQR ? (
                        <>
                          <CreditCard className="h-4 w-4 mr-2" />
                          Card Payment
                        </>
                      ) : (
                        <>
                          <QrCode className="h-4 w-4 mr-2" />
                          QR Payment
                        </>
                      )}
                    </Button>
                  </div>
                  
                  {showQR ? (
                    <div className="space-y-4">
                      <div className="glass-card p-4 sm:p-6 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                        <div className="text-center space-y-4 sm:space-y-6">
                          <div className="flex items-center justify-center gap-2">
                            <QrCode className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                            <h3 className="font-bold text-lg sm:text-xl">Scan to Pay</h3>
                          </div>
                          
                          <p className="text-xs sm:text-sm text-muted-foreground px-2">
                            Scan this QR code with any UPI app (Google Pay, PhonePe, Paytm, etc.)
                          </p>
                          
                          <div className="flex justify-center px-4">
                            <div className="p-3 sm:p-4 bg-white rounded-2xl shadow-lg max-w-full">
                              <img
                                src={qrImage}
                                alt="Payment QR Code"
                                className="w-48 h-48 sm:w-64 sm:h-64 object-contain mx-auto"
                              />
                            </div>
                          </div>

                          <div className="glass-card p-3 sm:p-4 rounded-lg border border-primary/30 bg-primary/5 mx-2 sm:mx-0">
                            <p className="text-xs text-muted-foreground mb-2 font-semibold">UPI ID</p>
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
                              <code className="text-sm sm:text-base font-mono font-semibold text-foreground break-all text-center sm:text-left">
                                {UPI_ID}
                              </code>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleCopyUPI}
                                className="glass-card shrink-0 w-full sm:w-auto"
                              >
                                {upiCopied? (
                                  <>
                                    <Check className="h-4 w-4 mr-1" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-4 w-4 mr-1" />
                                    Copy
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>

                          <div className="glass-card p-3 sm:p-4 rounded-lg border border-primary/30 bg-primary/5 mx-2 sm:mx-0">
                            <p className="text-xs text-muted-foreground mb-2 font-semibold">BINANCE ID</p>
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
                              <code className="text-sm sm:text-base font-mono font-semibold text-foreground break-all text-center sm:text-left">
                                {BINANCE_ID}
                              </code>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={handleCopyBINANCE}
                                className="glass-card shrink-0 w-full sm:w-auto"
                              >
                                {binanceCopied ? (
                                  <>
                                    <Check className="h-4 w-4 mr-1" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-4 w-4 mr-1" />
                                    Copy
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                          
                          <div className="pt-2">
                            <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                              Total Amount
                            </p>
                            <p className="font-bold text-primary text-xl sm:text-2xl">
                              ₹{calculatedTotal.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Card Number :<span className="bg-clip-text text-transparent bg-gradient-hero"> Not Working Switch to QR Method</span></Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          required
                          className="glass-card"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Expiry Date :<span className="bg-clip-text text-transparent bg-gradient-hero"> Not Working Switch to QR Method</span></Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            required
                            className="glass-card"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">CVV :<span className="bg-clip-text text-transparent bg-gradient-hero"> Not Working Switch to QR Method</span></Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            required
                            className="glass-card"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="sticky bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm pt-4 pb-2 sm:pb-0 sm:static sm:bg-transparent sm:backdrop-blur-none mt-6 -mx-6 px-6 sm:mx-0 sm:px-0">
                    <Button
                      type="submit"
                      className="w-full bg-gradient-cta hover:shadow-glow-cta transition-all text-base sm:text-lg py-5 sm:py-6"
                    >
                      Place Order - ₹{calculatedTotal.toFixed(2)}
                    </Button>
                  </div>
                </form>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card className="glass-card p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  {planData ? (
                    <div className="flex gap-3 p-4 rounded-lg glass-card border border-border/30">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#0D0F1A] to-[#1E2233] rounded-lg flex items-center justify-center">
                        <Shield className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm line-clamp-1">
                          {planData.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {planData.description}
                        </p>
                        <p className="text-sm font-bold text-primary mt-1">
                          ₹{planData.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#0D0F1A] to-[#1E2233] rounded-lg flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain p-1 rounded-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm line-clamp-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                          <p className="text-sm font-bold text-primary">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{calculatedTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ₹{calculatedTotal.toFixed(2)}
                  </span>
                </div>

                {isBulkOrder && (
                  <div className="mt-4 p-3 rounded-lg bg-gradient-cta/10 border border-cta/30">
                    <p className="text-sm text-center font-semibold">
                      🎉 Bulk Order Discount Applied!
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Payment Processing Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-8 rounded-2xl max-w-md w-full mx-4 animate-scale-in">
            {!paymentSuccess ? (
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <h3 className="text-2xl font-bold mb-2">Processing Payment...</h3>
                <p className="text-muted-foreground">Please do the payment manually AND connect with chat support. "THIS IS NOT FUNCTIONAL"</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                  <CheckCircle2 className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Payment Successful!</h3>
                <p className="text-muted-foreground">Redirecting to confirmation...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
