import ShoppingCart from '../ShoppingCart';
import chickenImage from "@assets/generated_images/Chicken_feet_product_image_86fc5050.png";
import gizzardImage from "@assets/generated_images/Gizzard_product_image_9005240f.png";

export default function ShoppingCartExample() {
  // todo: remove mock functionality
  const mockItems = [
    {
      id: "1",
      name: "Pata de Pollo",
      description: "Deliciosas patas de pollo deshidratadas",
      image: chickenImage,
      retailPrice: "45.00",
      wholesalePrice: "35.00",
      category: "Pollo",
      inStock: 25,
      quantity: 2,
      priceType: "retail" as const
    },
    {
      id: "2", 
      name: "Molleja",
      description: "Mollejas naturales para perros",
      image: gizzardImage,
      retailPrice: "38.00",
      wholesalePrice: "28.00", 
      category: "Pollo",
      inStock: 15,
      quantity: 1,
      priceType: "wholesale" as const
    }
  ];

  return (
    <ShoppingCart 
      items={mockItems}
      onUpdateQuantity={(id, quantity) => console.log('Update quantity:', id, quantity)}
      onRemoveItem={(id) => console.log('Remove item:', id)}
      onCheckout={() => console.log('Proceed to checkout')}
      isOpen={true}
    />
  );
}