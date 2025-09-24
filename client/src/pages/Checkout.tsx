import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  loadStripe,
  type Stripe,
  type StripeElements,
  type StripeCardElement
} from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { ArrowLeft, CreditCard, Wallet } from "lucide-react";
import type { CartItem } from "@/components/ShoppingCart";

interface CheckoutProps {
  onBackToCart: () => void;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: JSX.Element;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: "stripe",
    name: "Tarjeta de Crédito/Débito",
    icon: <CreditCard className="h-5 w-5" />
  },
  {
    id: "mercadopago",
    name: "MercadoPago",
    icon: <Wallet className="h-5 w-5" />
  }
];

// Stripe Checkout Form Component
function StripeCheckoutForm({ cartItems, totalAmount, customerInfo }: { 
  cartItems: CartItem[]; 
  totalAmount: number;
  customerInfo: CustomerInfo;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [, setLocation] = useLocation();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }
    
    setProcessing(true);
    setError(null);
    
    try {
      // Create payment intent on the server
      const response = await fetch('/api/payment/stripe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: totalAmount,
          currency: 'mxn',
          metadata: {
            customerName: customerInfo.name,
            customerEmail: customerInfo.email,
            items: cartItems.map(item => ({
              id: item.id,
              name: item.name,
              quantity: item.quantity,
              price: item.priceType === "retail" ? item.retailPrice : item.wholesalePrice
            }))
          }
        }),
      });
      
      const { clientSecret } = await response.json();
      
      if (!clientSecret) {
        throw new Error('Failed to create payment intent');
      }
      
      // Confirm the payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: customerInfo.name,
            email: customerInfo.email,
          },
        },
      });
      
      if (result.error) {
        setError(result.error.message || 'An error occurred during payment');
      } else {
        // Payment successful
        alert('Pago procesado exitosamente!');
        setLocation('/'); // Redirect to home or order confirmation page
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during payment');
    } finally {
      setProcessing(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border rounded-lg p-4">
        <CardElement 
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }}
        />
      </div>
      
      {error && (
        <div className="text-destructive text-sm">{error}</div>
      )}
      
      <Button 
        type="submit" 
        disabled={!stripe || processing}
        className="w-full"
      >
        {processing ? 'Procesando...' : `Pagar $${totalAmount.toFixed(2)}`}
      </Button>
    </form>
  );
}

// Main Checkout Component
export default function Checkout({ onBackToCart }: CheckoutProps) {
  const [, setLocation] = useLocation();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("stripe");
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: ""
  });
  
  // Fetch cart data
  const { data: cartData } = useQuery({
    queryKey: ["/api/cart"],
    queryFn: async (): Promise<{cart: any, items: any[]}> => {
      const response = await fetch("/api/cart");
      if (!response.ok) throw new Error("Failed to fetch cart");
      return response.json();
    }
  });
  
  const cartItems: CartItem[] = cartData?.items?.map((item: any) => ({
    ...item.product,
    quantity: item.quantity,
    priceType: cartData?.cart?.priceType || "retail"
  })) || [];
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice);
      return total + (price * item.quantity);
    }, 0);
  };
  
  const totalAmount = calculateTotal();
  
  // Initialize Stripe
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null);
  
  useEffect(() => {
    const initializeStripe = async () => {
      const response = await fetch('/api/config/stripe-public-key');
      const { publicKey } = await response.json();
      const stripe = await loadStripe(publicKey);
      setStripePromise(Promise.resolve(stripe));
    };
    
    initializeStripe();
  }, []);
  
  const handleCustomerInfoChange = (field: keyof CustomerInfo, value: string) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleMercadoPagoPayment = async () => {
    try {
      // Create MercadoPago preference on the server
      const response = await fetch('/api/payment/mercadopago', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            id: item.id,
            title: item.name,
            quantity: item.quantity,
            currency_id: 'MXN',
            unit_price: item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice)
          })),
          payer: {
            name: customerInfo.name,
            email: customerInfo.email,
            phone: {
              number: customerInfo.phone
            },
            address: {
              street_name: customerInfo.address,
              zip_code: customerInfo.zipCode
            }
          }
        }),
      });
      
      const { initPoint } = await response.json();
      
      if (initPoint) {
        // Redirect to MercadoPago
        window.location.href = initPoint;
      } else {
        throw new Error('Failed to create MercadoPago preference');
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'An error occurred during payment');
    }
  };
  
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={onBackToCart}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al carrito
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer Information */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Información del Cliente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input
                    id="name"
                    value={customerInfo.name}
                    onChange={(e) => handleCustomerInfoChange('name', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => handleCustomerInfoChange('email', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={customerInfo.phone}
                    onChange={(e) => handleCustomerInfoChange('phone', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input
                    id="address"
                    value={customerInfo.address}
                    onChange={(e) => handleCustomerInfoChange('address', e.target.value)}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">Ciudad</Label>
                    <Input
                      id="city"
                      value={customerInfo.city}
                      onChange={(e) => handleCustomerInfoChange('city', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      value={customerInfo.state}
                      onChange={(e) => handleCustomerInfoChange('state', e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="zipCode">Código Postal</Label>
                  <Input
                    id="zipCode"
                    value={customerInfo.zipCode}
                    onChange={(e) => handleCustomerInfoChange('zipCode', e.target.value)}
                    required
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Payment Method Selection */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Método de Pago</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={selectedPaymentMethod} 
                  onValueChange={setSelectedPaymentMethod}
                  className="space-y-3"
                >
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="flex items-center space-x-3">
                      <RadioGroupItem value={method.id} id={method.id} />
                      <Label htmlFor={method.id} className="flex items-center space-x-2 cursor-pointer">
                        {method.icon}
                        <span>{method.name}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                
                {/* Payment Form based on selected method */}
                <div className="mt-6">
                  {selectedPaymentMethod === "stripe" && stripePromise && (
                    <Elements stripe={stripePromise}>
                      <StripeCheckoutForm 
                        cartItems={cartItems} 
                        totalAmount={totalAmount}
                        customerInfo={customerInfo}
                      />
                    </Elements>
                  )}
                  
                  {selectedPaymentMethod === "mercadopago" && (
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        Serás redirigido a MercadoPago para completar tu pago de forma segura.
                      </p>
                      <Button 
                        onClick={handleMercadoPagoPayment}
                        className="w-full"
                        disabled={!customerInfo.name || !customerInfo.email}
                      >
                        <Wallet className="mr-2 h-4 w-4" />
                        Pagar con MercadoPago
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cartItems.map((item) => {
                    const price = item.priceType === "retail" ? parseFloat(item.retailPrice) : parseFloat(item.wholesalePrice);
                    const itemTotal = price * item.quantity;
                    
                    return (
                      <div key={item.id} className="flex items-center space-x-3 p-3 bg-card border rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">{item.name}</h4>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <Badge variant="outline">
                              {item.priceType === "retail" ? "Menudeo" : "Mayoreo"}
                            </Badge>
                            <span>${price.toFixed(2)} x {item.quantity}</span>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <span className="font-medium">${itemTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Envío</span>
                    <span>{totalAmount >= 500 ? 'Gratis' : '$0.00'}</span>
                  </div>
                  
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                Al completar tu compra, aceptas nuestros términos y condiciones.
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}