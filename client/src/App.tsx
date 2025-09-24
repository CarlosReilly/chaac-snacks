import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { apiRequest } from "@/lib/queryClient";

// Pages
import HomePage from "@/pages/HomePage";
import ProductCatalog from "@/pages/ProductCatalog";
import ProductDetail from "@/pages/ProductDetail";
import Checkout from "@/pages/Checkout";
import AboutUs from "@/pages/AboutUs";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

// Admin Pages
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import ProductManagement from "@/pages/admin/Products";
import OrderManagement from "@/pages/admin/Orders";
import ApiKeysManagement from "@/pages/admin/ApiKeys";

// Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShoppingCart, { type CartItem } from "@/components/ShoppingCart";
import type { Product } from "@/components/ProductCard";

function Router() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);

  // Fetch cart data from API
  const { data: cartData } = useQuery({
    queryKey: ["/api/cart"],
    queryFn: async (): Promise<{cart: any, items: any[]}> => {
      const response = await fetch("/api/cart");
      if (!response.ok) throw new Error("Failed to fetch cart");
      return response.json();
    }
  });

  // Add item to cart mutation
  const addToCartMutation = useMutation({
    mutationFn: async ({ productId, quantity = 1 }: { productId: string; quantity?: number }) => {
      return apiRequest("POST", `/api/cart/items`, { productId, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });

  // Update cart item quantity mutation
  const updateCartMutation = useMutation({
    mutationFn: async ({ productId, quantity }: { productId: string; quantity: number }) => {
      return apiRequest("PUT", `/api/cart/items/${productId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });

  // Remove item from cart mutation
  const removeFromCartMutation = useMutation({
    mutationFn: async (productId: string) => {
      return apiRequest("DELETE", `/api/cart/items/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    }
  });

  const addToCart = (product: Product) => {
    console.log('Adding to cart:', product.name);
    addToCartMutation.mutate({ productId: product.id, quantity: 1 });
    
    // Show cart briefly when item is added
    setIsCartOpen(true);
    setTimeout(() => setIsCartOpen(false), 2000);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    
    updateCartMutation.mutate({ productId, quantity });
  };

  const removeFromCart = (productId: string) => {
    removeFromCartMutation.mutate(productId);
  };

  const handleCheckout = () => {
    console.log('Proceeding to checkout with items:', cartData?.items);
    // Navigate to checkout page
    setIsCheckout(true);
    setIsCartOpen(false);
  };

  const handleBackToCart = () => {
    setIsCheckout(false);
  };

  // Transform cart data for ShoppingCart component
  const cartItems: CartItem[] = cartData?.items?.map((item: any) => ({
    ...item.product,
    quantity: item.quantity,
    priceType: cartData?.cart?.priceType || "retail"
  })) || [];

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice);
      return total + (price * item.quantity);
    }, 0);
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // If we're in checkout mode, show the checkout page
  if (isCheckout) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header 
          cartItemCount={totalCartItems}
          onCartClick={() => setIsCartOpen(!isCartOpen)}
        />
        <main className="flex-1">
          <Checkout onBackToCart={handleBackToCart} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartItemCount={totalCartItems}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />
      
      <main className="flex-1">
        <Switch>
          <Route path="/" component={() => <HomePage onAddToCart={addToCart} />} />
          <Route path="/productos" component={() => <ProductCatalog onAddToCart={addToCart} />} />
          <Route path="/producto/:id" component={() => <ProductDetail onAddToCart={addToCart} />} />
          <Route path="/nosotros" component={AboutUs} />
          <Route path="/contacto" component={Contact} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/admin/products" component={ProductManagement} />
          <Route path="/admin/orders" component={OrderManagement} />
          <Route path="/admin/api-keys" component={ApiKeysManagement} />
          
          <Route component={NotFound} />
        </Switch>
      </main>

      <Footer />

      {/* Shopping Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-96">
          <div 
            className="absolute inset-0 bg-black/50 lg:hidden" 
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background border-l border-border shadow-xl lg:w-96">
            <div className="h-full overflow-y-auto p-4">
              <ShoppingCart
                items={cartItems}
                onUpdateQuantity={updateCartQuantity}
                onRemoveItem={removeFromCart}
                onCheckout={handleCheckout}
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;