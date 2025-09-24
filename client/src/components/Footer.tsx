import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Phone, Mail, MapPin, Heart } from "lucide-react";
import logoImage from "@assets/logochaac_1758675315667.jpg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Inicio" },
    { href: "/productos", label: "Productos" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/contacto", label: "Contacto" },
  ];

  const socialLinks = [
    { icon: <Facebook className="h-4 w-4" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="h-4 w-4" />, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src={logoImage} alt="Botanas Chaac Logo" className="h-10 w-10 rounded-full" />
              <div>
                <h3 className="font-bold text-lg">Botanas Chaac</h3>
                <p className="text-sm text-muted-foreground">Delicias Naturales</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Snacks saludables y naturales para tu mejor amigo. 
              Calidad garantizada en cada producto.
            </p>
            <div className="flex space-x-2">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="icon"
                  asChild
                  data-testid={`button-social-${social.label.toLowerCase()}`}
                >
                  <a href={social.href} aria-label={social.label}>
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Enlaces Rápidos</h4>
            <nav className="flex flex-col space-y-2">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button 
                    variant="ghost" 
                    className="justify-start p-0 h-auto font-normal text-muted-foreground hover:text-foreground"
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span data-testid="text-phone">+52 999 123 4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span data-testid="text-email">info@botanaschaac.com</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span data-testid="text-address">
                  Mérida, Yucatán<br />
                  México
                </span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold">Horarios</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Lun - Vie:</span>
                <span data-testid="text-weekday-hours">9:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sábado:</span>
                <span data-testid="text-saturday-hours">9:00 - 14:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo:</span>
                <span data-testid="text-sunday-hours" className="text-muted-foreground">Cerrado</span>
              </div>
            </div>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
              <p className="text-xs text-primary">
                💰 Descuentos especiales en compras mayoristas
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Botanas Chaac. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>Hecho con</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>para nuestros amigos peludos</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}