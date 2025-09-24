import PriceToggle from '../PriceToggle';
import { useState } from 'react';

export default function PriceToggleExample() {
  const [priceType, setPriceType] = useState<"retail" | "wholesale">("retail");

  return (
    <PriceToggle 
      priceType={priceType} 
      onToggle={(type) => {
        setPriceType(type);
        console.log('Price type changed to:', type);
      }} 
    />
  );
}