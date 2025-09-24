import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { Heart, Leaf, Award, Users, Clock, MapPin } from "lucide-react";
import logoImage from "@assets/logochaac_1758675315667.jpg";

export default function AboutUs() {
  const [, setLocation] = useLocation();

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Amor por las Mascotas",
      description: "Cada producto es creado pensando en el bienestar y la felicidad de tu mascota."
    },
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "Ingredientes Naturales",
      description: "Utilizamos solo ingredientes 100% naturales, sin conservadores ni químicos artificiales."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Calidad Premium",
      description: "Mantenemos los más altos estándares de calidad en cada paso de nuestro proceso."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Servicio Personalizado",
      description: "Ofrecemos atención personalizada tanto para clientes minoristas como mayoristas."
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Fundación",
      description: "Inicio de Botanas Chaac con la misión de crear snacks naturales para mascotas en Yucatán."
    },
    {
      year: "2021",
      title: "Primeros Productos",
      description: "Lanzamiento de nuestra línea inicial de snacks de pollo deshidratado."
    },
    {
      year: "2022",
      title: "Expansión",
      description: "Crecimiento a nivel regional y establecimiento de canales de venta mayorista."
    },
    {
      year: "2023",
      title: "Certificaciones",
      description: "Obtención de certificaciones de calidad y procesos orgánicos."
    },
    {
      year: "2024",
      title: "Presente",
      description: "Más de 1,000 mascotas felices y expandiendo a nivel nacional."
    }
  ];

  const stats = [
    { number: "1,000+", label: "Mascotas Felices" },
    { number: "500+", label: "Clientes Satisfechos" },
    { number: "4.9", label: "Calificación Promedio" },
    { number: "24/7", label: "Atención al Cliente" }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={logoImage} 
              alt="Botanas Chaac Logo" 
              className="h-24 w-24 rounded-full shadow-lg"
              data-testid="img-logo"
            />
          </div>
          <h1 className="text-4xl font-bold mb-6">Sobre Botanas Chaac</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Somos una empresa yucateca dedicada a crear snacks naturales y saludables 
            para mascotas, con el compromiso de ofrecer solo lo mejor para tu mejor amigo.
          </p>
          <Badge variant="secondary" className="text-lg px-4 py-2">
            Fundada en Mérida, Yucatán 🌴
          </Badge>
        </section>

        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Botanas Chaac nació del amor profundo por nuestras mascotas y la preocupación 
                  por ofrecerles snacks verdaderamente saludables y naturales. Como dueños de 
                  mascotas, entendemos la importancia de una alimentación de calidad.
                </p>
                <p>
                  Ubicados en el hermoso estado de Yucatán, aprovechamos la riqueza de 
                  ingredientes naturales de nuestra región para crear productos únicos que 
                  combinan tradición, calidad y amor por los animales.
                </p>
                <p>
                  Nuestro nombre "Chaac" honra al dios maya de la lluvia, símbolo de vida 
                  y abundancia, reflejando nuestro compromiso con productos que nutren y 
                  dan vida a nuestras queridas mascotas.
                </p>
              </div>
            </div>
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Nuestra Misión</h3>
                <p className="text-muted-foreground italic mb-6">
                  "Crear snacks naturales de la más alta calidad que fortalezcan el vínculo 
                  entre las mascotas y sus familias, promoviendo su salud y felicidad."
                </p>
                <div className="flex justify-center space-x-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl">⭐</span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada producto que creamos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover-elevate" data-testid={`value-${index}`}>
                <CardContent className="pt-8">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestro Crecimiento</h2>
            <p className="text-muted-foreground">
              Un viaje de dedicación y crecimiento constante
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`milestone-${index}`}>
                  <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                    {milestone.year}
                  </div>
                  <Card className="flex-1 hover-elevate">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Clock className="h-5 w-5" />
                        <span>{milestone.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-16 bg-primary text-primary-foreground rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Nuestros Logros</h2>
            <p className="opacity-90">
              Números que reflejan nuestro compromiso y dedicación
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Location & Contact */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Nuestra Ubicación</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Nos encontramos en el corazón de Mérida, Yucatán, donde la tradición 
                  maya se encuentra con la innovación moderna.
                </p>
                <div className="space-y-2">
                  <p><strong>Dirección:</strong> Mérida, Yucatán, México</p>
                  <p><strong>Teléfono:</strong> +52 999 123 4567</p>
                  <p><strong>Email:</strong> info@botanaschaac.com</p>
                </div>
                <Button 
                  className="w-full"
                  onClick={() => setLocation("/contacto")}
                  data-testid="button-contact-us"
                >
                  Contáctanos
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle>¿Por qué Elegir Botanas Chaac?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">✓</Badge>
                    <span>Ingredientes 100% naturales y orgánicos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">✓</Badge>
                    <span>Procesos de calidad certificados</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">✓</Badge>
                    <span>Precios competitivos al mayoreo y menudeo</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">✓</Badge>
                    <span>Atención personalizada y profesional</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">✓</Badge>
                    <span>Envío rápido y seguro</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setLocation("/productos")}
                  data-testid="button-view-products"
                >
                  Ver Nuestros Productos
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}