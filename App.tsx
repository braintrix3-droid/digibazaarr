import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { CartProvider } from "./contexts/CartContext";
import { SupabaseProvider } from "./contexts/SupabaseProvider";

import Index from "./pages/Index";
import Store from "./pages/Store";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Checkout from "./pages/Checkout";
import Docs from "./pages/Docs";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/WhatsAppButton";

// ✅ Smooth scroll-to-top on route change
import ScrollToTop from "./components/ScrollToTop";

// ✅ Supabase client
import { supabase } from "./supabaseClient";

const queryClient = new QueryClient();

// ✅ Test Supabase connection once
const testSupabaseConnection = async () => {
  const { data, error } = await supabase.from("products").select("*");
  if (error) {
    console.error("❌ Supabase connection failed:", error.message);
  } else {
    console.log("✅ Supabase connected successfully!", data);
  }
};

const App = () => {
  useEffect(() => {
    testSupabaseConnection();
  }, []);

  return (
    <SupabaseProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <CartProvider>
            <BrowserRouter>
              {/* ✅ Smooth scroll between pages */}
              <ScrollToTop />

              {/* ✅ Toast notifications */}
              <Toaster />
              <Sonner />

              {/* ✅ Routes */}
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/store" element={<Store />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/docs" element={<Docs />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="*" element={<NotFound />} />
              </Routes>

              {/* ✅ Floating WhatsApp button */}
              <WhatsAppButton />
            </BrowserRouter>
          </CartProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </SupabaseProvider>
  );
};

export default App;
