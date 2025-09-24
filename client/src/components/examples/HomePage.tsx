import HomePage from '../../pages/HomePage';

export default function HomePageExample() {
  return (
    <HomePage 
      onAddToCart={(product: any) => console.log('Added to cart:', product.name)} 
    />
  );
}