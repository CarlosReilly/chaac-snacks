import ProductCatalog from '../../pages/ProductCatalog';

export default function ProductCatalogExample() {
  return (
    <ProductCatalog 
      onAddToCart={(product: any) => console.log('Added to cart:', product.name)} 
    />
  );
}