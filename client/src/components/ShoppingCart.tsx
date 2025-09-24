import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Minus, ShoppingBag, CreditCard } from "lucide-react";
import { useState } from "react";
import type { Product } from "./ProductCard";

export interface CartItem extends Product {
  quantity: number;
  priceType: "retail" | "wholesale";
}

interface ShoppingCartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ShoppingCart({ 
  items, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout,
  isOpen = true,
  onClose 
}: ShoppingCartProps) {
  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const price = item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice);
      return total + (price * item.quantity);
    }, 0);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <Card className="w-full max-w-md" data-testid="card-shopping-cart">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center space-x-2">
          <ShoppingBag className="h-5 w-5" />
          <span>Carrito de Compras</span>
          {totalItems > 0 && (
            <Badge variant="secondary" data-testid="badge-total-items">
              {totalItems}
            </Badge>
          )}
        </CardTitle>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-cart">
            ×
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground" data-testid="text-empty-cart">
            <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Tu carrito está vacío</p>
            <p className="text-sm">Agrega algunos productos deliciosos para tu mascota</p>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {items.map((item) => {
                const price = item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice);
                const itemTotal = price * item.quantity;
                
                return (
                  <div 
                    key={item.id} 
                    className="flex items-center space-x-3 p-3 bg-card border border-card-border rounded-lg"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                      data-testid={`img-cart-${item.id}`}
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate" data-testid={`text-cart-name-${item.id}`}>
                        {item.name}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Badge variant="outline">
                          {item.priceType === "retail" ? "Menudeo" : "Mayoreo"}
                        </Badge>
                        <span>${price.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium" data-testid={`text-quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    {/* Item Total & Remove */}
                    <div className="flex flex-col items-end space-y-1">
                      <span className="font-medium text-sm" data-testid={`text-item-total-${item.id}`}>
                        ${itemTotal.toFixed(2)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive hover:bg-destructive/10"
                        onClick={() => onRemoveItem(item.id)}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span data-testid="text-cart-total">${calculateTotal().toFixed(2)}</span>
              </div>
              
              <Button 
                className="w-full"
                onClick={onCheckout}
                data-testid="button-checkout"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Proceder al Pago
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                Envío gratis en compras mayores a $500
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}