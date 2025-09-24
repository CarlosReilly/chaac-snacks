import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, User } from "lucide-react";

interface PriceToggleProps {
  priceType: "retail" | "wholesale";
  onToggle: (type: "retail" | "wholesale") => void;
}

export default function PriceToggle({ priceType, onToggle }: PriceToggleProps) {
  return (
    <div className="flex items-center justify-center space-x-1 bg-card border border-card-border rounded-lg p-1">
      <Button
        variant={priceType === "retail" ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle("retail")}
        className="flex items-center space-x-2"
        data-testid="button-price-retail"
      >
        <User className="h-4 w-4" />
        <span>Menudeo</span>
        {priceType === "retail" && <Badge variant="secondary" className="text-xs">Activo</Badge>}
      </Button>
      
      <Button
        variant={priceType === "wholesale" ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle("wholesale")}
        className="flex items-center space-x-2"
        data-testid="button-price-wholesale"
      >
        <Users className="h-4 w-4" />
        <span>Mayoreo</span>
        {priceType === "wholesale" && <Badge variant="secondary" className="text-xs">Activo</Badge>}
      </Button>
    </div>
  );
}