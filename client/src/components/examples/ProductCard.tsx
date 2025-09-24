import ProductCard from '../ProductCard';
import chickenImage from "@assets/generated_images/Chicken_feet_product_image_86fc5050.png";

export default function ProductCardExample() {
  // todo: remove mock functionality
  const mockProduct = {
    id: "1",
    name: "Pata de Pollo",
    description: "Deliciosas patas de pollo deshidratadas, perfectas para perros de todos los tamaños. Ricas en colágeno y proteína natural.",
    image: chickenImage,
    retailPrice: "45.00",
    wholesalePrice: "35.00",
    category: "Pollo",
    inStock: 25
  };

  return (
    <div className="w-80">
      <ProductCard 
        product={mockProduct}
        priceType="retail"
        onAddToCart={(product) => console.log('Added to cart:', product.name)}
        onToggleFavorite={(id) => console.log('Toggled favorite:', id)}
        isFavorite={false}
      />
    </div>
  );
}