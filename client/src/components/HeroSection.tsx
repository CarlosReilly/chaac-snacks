import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Leaf, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_image_with_happy_dog_91677a9c.png";

interface HeroSectionProps {
  onShopNowClick?: () => void;
}

export default function HeroSection({ onShopNowClick }: HeroSectionProps) {
  const benefits = [
    { icon: <Leaf className="h-5 w-5" />, text: "100% Natural" },
    { icon: <Heart className="h-5 w-5" />, text: "Hecho con Amor" },
    { icon: <Shield className="h-5 w-5" />, text: "Calidad Garantizada" },
  ];

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            ¡Delicias Naturales para tu{" "}
            <span className="text-white px-3 py-1 rounded-lg">
              Mejor Amigo
            </span>
            !
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Snacks saludables y deliciosos que tu mascota va a amar. 
            Hechos con ingredientes naturales de la más alta calidad.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white"
                data-testid={`benefit-${index}`}
              >
                {benefit.icon}
                <span className="font-medium">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 border border-primary-border"
              onClick={onShopNowClick}
              data-testid="button-shop-now"
            >
              Comprar Ahora
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              data-testid="button-learn-more"
            >
              Conoce Más
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 text-white/80">
            <p className="text-sm mb-2">Más de 1,000 mascotas felices</p>
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
              <span className="ml-2 text-sm">4.9/5 estrellas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}