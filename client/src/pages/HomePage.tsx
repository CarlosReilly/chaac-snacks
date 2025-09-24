import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import HeroSection from "@/components/HeroSection";
import ProductCard, { type Product } from "@/components/ProductCard";
import PriceToggle from "@/components/PriceToggle";
import { Star, Truck, Shield, Award, ArrowRight } from "lucide-react";

interface HomePageProps {
  onAddToCart?: (product: Product) => void;
}

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [, setLocation] = useLocation();
  const [priceType, setPriceType] = useState<"retail" | "wholesale">("retail");

  // Fetch products from API
  const { data: allProducts = [], isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ["/api/products"],
    queryFn: async (): Promise<Product[]> => {
      console.log("Fetching products from API...");
      const response = await fetch("/api/products");
      console.log("Products API response status:", response.status);
      if (!response.ok) throw new Error("Failed to fetch products");
      const products = await response.json();
      console.log("Products received:", products);
      return products;
    }
  });

  // Log products for debugging
  useEffect(() => {
    console.log("Products loaded:", allProducts);
    // Log image paths for each product
    allProducts.forEach((product, index) => {
      console.log(`Product ${index + 1} image path:`, product.image);
      console.log(`Product ${index + 1} full image URL:`, `${window.location.origin}${product.image}`);
    });
  }, [allProducts]);

  // Show first 3 products as featured
  const featuredProducts = allProducts.slice(0, 3);

  const benefits = [
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "100% Natural",
      description: "Sin conservadores artificiales ni químicos dañinos"
    },
    {
      icon: <Award className="h-6 w-6 text-primary" />,
      title: "Calidad Premium",
      description: "Ingredientes seleccionados de la más alta calidad"
    },
    {
      icon: <Truck className="h-6 w-6 text-primary" />,
      title: "Envío Gratis",
      description: "En compras mayores a $500 pesos"
    },
    {
      icon: <Star className="h-6 w-6 text-primary" />,
      title: "Satisfacción Garantizada",
      description: "Garantía de devolución si no estás satisfecho"
    }
  ];

  // todo: remove mock functionality
  const testimonials = [
    {
      name: "María González",
      pet: "Luna (Golden Retriever)",
      rating: 5,
      comment: "Luna ama las patas de pollo de Botanas Chaac. Son su snack favorito y veo que están hechas con mucho cuidado."
    },
    {
      name: "Carlos Pérez", 
      pet: "Max (Labrador)",
      rating: 5,
      comment: "Excelente calidad y precios justos. Max siempre está emocionado cuando ve el empaque de Botanas Chaac."
    },
    {
      name: "Ana Rodríguez",
      pet: "Toby (Schnauzer)",
      rating: 5,
      comment: "Compro al mayoreo para mi criadero. La calidad es consistente y mis perros están más saludables."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onShopNowClick={() => setLocation("/productos")} />

      {/* Price Toggle Section */}
      <section className="py-8 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Elige tu Tipo de Compra</h2>
          <PriceToggle priceType={priceType} onToggle={setPriceType} />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {priceType === "retail" 
              ? "Precios al menudeo perfectos para mascotas individuales y compras pequeñas."
              : "Precios especiales al mayoreo para criadores, veterinarias y distribuidores."
            }
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Productos Destacados</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre nuestros snacks más populares, hechos con ingredientes naturales 
              que tu mascota va a adorar.
            </p>
          </div>

          {productsLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-2 text-muted-foreground">Cargando productos...</span>
            </div>
          ) : productsError ? (
            <div className="text-center py-12">
              <p className="text-destructive">Error al cargar los productos: {productsError.message}</p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No hay productos disponibles en este momento.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priceType={priceType}
                  onAddToCart={onAddToCart}
                  data-testid={`featured-product-${product.id}`}
                />
              ))}
            </div>
          )}

          <div className="text-center">
            <Button 
              size="lg" 
              onClick={() => setLocation("/productos")}
              data-testid="button-view-all-products"
            >
              Ver Todos los Productos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">¿Por qué Elegir Botanas Chaac?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nos comprometemos a ofrecer los mejores snacks naturales para tu mascota.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover-elevate" data-testid={`benefit-${index}`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Lo que Dicen Nuestros Clientes</h2>
            <p className="text-muted-foreground">
              Miles de mascotas felices y dueños satisfechos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate" data-testid={`testimonial-${index}`}>
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {testimonial.pet}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿Listo para Consentir a tu Mascota?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Únete a miles de familias que ya confían en Botanas Chaac para 
            mantener a sus mascotas felices y saludables.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => setLocation("/productos")}
              data-testid="button-cta-shop"
            >
              Comprar Ahora
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setLocation("/contacto")}
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-cta-contact"
            >
              Contáctanos
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}