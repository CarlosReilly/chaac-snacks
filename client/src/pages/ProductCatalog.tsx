import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import ProductCard, { type Product } from "@/components/ProductCard";
import PriceToggle from "@/components/PriceToggle";
import { Search, Filter, Grid, List, Loader2 } from "lucide-react";

interface ProductCatalogProps {
  onAddToCart?: (product: Product) => void;
}

export default function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  const [priceType, setPriceType] = useState<"retail" | "wholesale">("retail");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Fetch products from API
  const { data: allProducts = [], isLoading: productsLoading, error } = useQuery({
    queryKey: ["/api/products"],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json();
    }
  });

  const categories = ["all", ...Array.from(new Set(allProducts.map(p => p.category)))];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Catálogo de Productos</h1>
          <p className="text-muted-foreground max-w-2xl">
            Explora nuestra selección completa de snacks naturales para mascotas. 
            Todos nuestros productos están hechos con ingredientes de la más alta calidad.
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-6 mb-8">
          {/* Price Toggle */}
          <div className="flex justify-center">
            <PriceToggle priceType={priceType} onToggle={setPriceType} />
          </div>

          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5" />
                <span>Filtros y Búsqueda</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>

              {/* Categories and View Mode */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      data-testid={`button-category-${category}`}
                    >
                      {category === "all" ? "Todos" : category}
                    </Button>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Vista:</span>
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    data-testid="button-view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    data-testid="button-view-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-muted-foreground" data-testid="text-results-count">
            Mostrando {filteredProducts.length} de {allProducts.length} productos
          </p>
          <Badge variant="secondary">
            Precios: {priceType === "retail" ? "Menudeo" : "Mayoreo"}
          </Badge>
        </div>

        {/* Loading State */}
        {productsLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Cargando productos...</span>
          </div>
        ) : error ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-destructive mb-4">
                Error al cargar los productos. Por favor, intenta de nuevo.
              </p>
              <Button 
                variant="outline" 
                onClick={() => window.location.reload()}
                data-testid="button-reload"
              >
                Recargar
              </Button>
            </CardContent>
          </Card>
        ) : filteredProducts.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-muted-foreground mb-4">
                No se encontraron productos que coincidan con tu búsqueda.
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                data-testid="button-clear-filters"
              >
                Limpiar Filtros
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1"
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceType={priceType}
                onAddToCart={onAddToCart}
                data-testid={`catalog-product-${product.id}`}
              />
            ))}
          </div>
        )}

        {/* Load More (placeholder for pagination) */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" data-testid="button-load-more">
              Cargar Más Productos
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}