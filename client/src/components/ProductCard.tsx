import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  retailPrice: string;
  wholesalePrice: string;
  category: string;
  inStock: number;
}

interface ProductCardProps {
  product: Product;
  priceType: "retail" | "wholesale";
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  isFavorite?: boolean;
}

export default function ProductCard({ 
  product, 
  priceType, 
  onAddToCart, 
  onToggleFavorite,
  isFavorite = false 
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedPresentation, setSelectedPresentation] = useState("100g");
  const [, setLocation] = useLocation();
  
  // Define fixed prices for each presentation
  const getPriceForPresentation = () => {
    // Convert string prices to numbers
    const retailPrice = parseFloat(product.retailPrice);
    const wholesalePrice = parseFloat(product.wholesalePrice);
    
    // Use the appropriate price based on priceType
    const basePrice = priceType === "retail" ? retailPrice : wholesalePrice;
    
    // Return fixed prices based on presentation
    switch (selectedPresentation) {
      case "100g":
        return 50.00;
      case "250g":
        return 90.00;
      case "500g":
        return 150.00;
      default:
        return basePrice;
    }
  };

  const displayPrice = getPriceForPresentation().toFixed(2);

  // Log the image path for debugging
  console.log("Product image path:", product.image);
  console.log("Window origin:", window.location.origin);
  console.log("Full image URL would be:", `${window.location.origin}${product.image}`);

  // Check if image path is valid
  const isImagePathValid = product.image && product.image.trim() !== '';
  console.log("Is image path valid:", isImagePathValid);
  
  // Check if it's a local image path
  const isLocalImagePath = product.image && product.image.startsWith('/local-images/');
  console.log("Is local image path:", isLocalImagePath);

  // State for image loading
  const [imageLoadError, setImageLoadError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Handle image URL construction
  const getImageUrl = () => {
    if (!product.image) return '';
    
    // If it's already an absolute URL, return as is
    if (product.image.startsWith('http')) {
      return product.image;
    }
    
    // If it's a local image path, it should work as is
    if (product.image.startsWith('/local-images/')) {
      return product.image;
    }
    
    // For relative paths, construct the full URL
    return product.image;
  };

  const imageUrl = getImageUrl();
  console.log("Final image URL:", imageUrl);

  return (
    <Card 
      className="group hover-elevate transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative">
        {/* Product Image - Clickable to go to product detail */}
        <div 
          className="aspect-square overflow-hidden bg-card cursor-pointer"
          onClick={() => setLocation(`/producto/${product.id}`)}
        >
          {isImagePathValid && !imageLoadError ? (
            <img 
              src={imageUrl} 
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${imageLoaded ? '' : 'opacity-0'}`}
              data-testid={`img-product-${product.id}`}
              onError={(e) => {
                console.error("Error loading image:", product.image);
                console.error("Full URL attempted:", `${window.location.origin}${product.image}`);
                console.error("Computed image URL:", imageUrl);
                setImageLoadError(true);
                // Set a fallback image or hide the image element
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
              onLoad={() => {
                console.log("Successfully loaded image:", product.image);
                console.log("Computed image URL:", imageUrl);
                setImageLoaded(true);
              }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-500 p-4 text-center">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-sm">Imagen no disponible</span>
            </div>
          )}
        </div>
        
        {/* Category Badge */}
        <Badge 
          variant="secondary" 
          className="absolute top-2 left-2"
          data-testid={`badge-category-${product.id}`}
        >
          {product.category}
        </Badge>
        
        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-200 ${
            isFavorite ? 'text-red-500' : 'text-gray-500'
          }`}
          onClick={() => onToggleFavorite?.(product.id)}
          data-testid={`button-favorite-${product.id}`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>

        {/* Stock Status */}
        {product.inStock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive" data-testid={`badge-stock-${product.id}`}>
              Agotado
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1" data-testid={`text-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2" data-testid={`text-description-${product.id}`}>
          {product.description}
        </p>
        
        {/* Presentation Selector */}
        <div className="mb-3">
          <label className="text-sm font-medium text-muted-foreground mb-1 block">
            Presentación
          </label>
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
        
        {/* Price Display */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {priceType === "retail" ? "Precio Menudeo" : "Precio Mayoreo"}
            </span>
            <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
              ${displayPrice}
            </span>
          </div>
          
          {/* Show both prices on hover for comparison */}
          {isHovered && (
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Menudeo: ${product.retailPrice}</span>
                <span>Mayoreo: ${product.wholesalePrice}</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={() => onAddToCart?.(product)}
          disabled={product.inStock === 0}
          data-testid={`button-add-cart-${product.id}`}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.inStock === 0 ? 'Agotado' : 'Agregar al Carrito'}
        </Button>
      </CardFooter>
    </Card>
  );
}