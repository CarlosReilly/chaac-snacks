import { useState } from "react";
import { useParams, useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Product } from "@/components/ProductCard";

interface ProductDetailProps {
  onAddToCart?: (product: Product) => void;
}

export default function ProductDetail({ onAddToCart }: ProductDetailProps) {
  const [selectedPresentation, setSelectedPresentation] = useState("100g");
  const [location, setLocation] = useLocation();
  
  // Get product ID from URL params
  const params = useParams();
  const productId = params.id as string;

  // Fetch product data from API
  const { data: product, isLoading, error } = useQuery({
    queryKey: [`/api/products/${productId}`],
    queryFn: async (): Promise<Product> => {
      const response = await fetch(`/api/products/${productId}`);
      if (!response.ok) throw new Error("Failed to fetch product");
      return response.json();
    },
    enabled: !!productId
  });

  // Define fixed prices for each presentation
  const getPriceForPresentation = () => {
    if (!product) return 0;
    
    // Return fixed prices based on presentation
    switch (selectedPresentation) {
      case "100g":
        return 50.00;
      case "250g":
        return 90.00;
      case "500g":
        return 150.00;
      default:
        return 50.00;
    }
  };

  const displayPrice = getPriceForPresentation().toFixed(2);

  if (isLoading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Cargando producto...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-destructive mb-4">
                Error al cargar el producto. Por favor, intenta de nuevo.
              </p>
              <Button 
                variant="outline" 
                onClick={() => setLocation("/productos")}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al catálogo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/productos")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al catálogo
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2">
              <div className="aspect-square overflow-hidden bg-card">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="md:w-1/2">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">{product.name}</CardTitle>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  {product.inStock === 0 && (
                    <Badge variant="destructive">Agotado</Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Product Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Descripción</h3>
                  <p className="text-muted-foreground">
                    {product.description}
                  </p>
                </div>

                {/* Presentation Selector */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Presentación</h3>
                  <div className="max-w-xs">
                    <Select value={selectedPresentation} onValueChange={setSelectedPresentation}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="100g">100g - $50.00</SelectItem>
                        <SelectItem value="250g">250g - $90.00</SelectItem>
                        <SelectItem value="500g">500g - $150.00</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Nutritional Information Section - Only for Patas de Pollo */}
                {product.name === "Patitas de Pollo" && (
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-3">Información Nutrimental</h3>
                    <div className="bg-card p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Nutrientes principales:</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Colágeno:</span> Es el componente principal, clave para la elasticidad de la piel y la salud de cartílagos y huesos.</li>
                        <li><span className="font-medium">Proteínas:</span> Fundamentales para la reparación y crecimiento de los tejidos corporales.</li>
                        <li><span className="font-medium">Minerales:</span> Contienen calcio y fósforo, esenciales para la fortaleza ósea y dental.</li>
                        <li><span className="font-medium">Vitaminas del complejo B:</span> Incluyendo folato (Vitamina B9), que ayuda en el metabolismo celular y la prevención de anomalías congénitas.</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Nutritional Information Section - Only for Molleja de Pollo */}
                {product.name === "Molleja de Pollo" && (
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-3">Información Nutrimental</h3>
                    <div className="bg-card p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Nutrientes Clave</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Proteínas:</span> Fundamentales para la construcción muscular y la reparación de tejidos.</li>
                        <li><span className="font-medium">Vitaminas B:</span> Incluyendo riboflavina (B2), niacina (B3) y B12, que apoyan el metabolismo energético y la función cerebral.</li>
                      </ul>
                      
                      <h4 className="font-medium mb-2 mt-4">Minerales:</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Zinc:</span> Importante para la salud inmunológica y la piel.</li>
                        <li><span className="font-medium">Hierro:</span> Esencial para la formación de glóbulos rojos y el transporte de oxígeno.</li>
                        <li><span className="font-medium">Selenio:</span> Un mineral importante para la salud general y la defensa antioxidante.</li>
                      </ul>
                      
                      <h4 className="font-medium mb-2 mt-4">Beneficios Adicionales</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Bajo en Grasa y Sin Gluten:</span> Una opción saludable para perros con sensibilidad alimentaria o alergias.</li>
                        <li><span className="font-medium">Colágeno:</span> Contribuyen con colágeno, útil para la salud de las articulaciones.</li>
                        <li><span className="font-medium">Salud Dental:</span> La acción de masticar ayuda a fortalecer la mandíbula y mejorar la salud dental.</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Nutritional Information Section - Only for Hígado de Pollo */}
                {product.name === "Hígado de Pollo" && (
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-3">Información Nutrimental</h3>
                    <div className="bg-card p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Macronutrientes (por 100 gramos)</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Proteína:</span> Alta, esencial para la reparación celular y la energía.</li>
                        <li><span className="font-medium">Grasas:</span> Moderadas, aunque el hígado de pollo crudo puede tener un contenido de grasa bajo.</li>
                        <li><span className="font-medium">Carbohidratos:</span> Muy bajos o nulos, ya que es un alimento de origen animal.</li>
                      </ul>
                      
                      <h4 className="font-medium mb-2 mt-4">Micronutrientes y Vitaminas</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Vitamina A:</span> Muy alto contenido, crucial para la salud ocular y la visión.</li>
                        <li><span className="font-medium">Hierro:</span> Cantidad elevada, ayuda a combatir la anemia y a formar glóbulos rojos.</li>
                        <li><span className="font-medium">Vitamina B12:</span> Abundante, apoya la producción de glóbulos rojos y la regeneración celular.</li>
                        <li><span className="font-medium">Minerales:</span> Aporta una buena cantidad de hierro, zinc, magnesio y fósforo.</li>
                      </ul>
                      
                      <h4 className="font-medium mb-2 mt-4">Beneficios para la Salud</h4>
                      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                        <li><span className="font-medium">Combate la anemia:</span> El alto contenido de hierro y vitamina B12 lo hace ideal para quienes sufren de este padecimiento.</li>
                        <li><span className="font-medium">Salud ocular:</span> La gran cantidad de vitamina A protege la visión.</li>
                        <li><span className="font-medium">Fortalece el sistema inmunitario:</span> Contribuye con hierro, zinc, magnesio y fósforo.</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Price Display */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">Precio</span>
                    <span className="text-3xl font-bold text-primary">
                      ${displayPrice}
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => onAddToCart?.(product)}
                  disabled={product.inStock === 0}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {product.inStock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                </Button>
              </CardFooter>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}