import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, EyeOff, Key } from "lucide-react";
import AdminNavigation from "@/components/admin/Navigation";

interface ApiKeys {
  STRIPE_PUBLIC_KEY: string;
  STRIPE_SECRET_KEY: string;
  MERCADOPAGO_PUBLIC_KEY: string;
  MERCADOPAGO_ACCESS_TOKEN: string;
}

export default function ApiKeysManagement() {
  const [, setLocation] = useLocation();
  const [apiKeys, setApiKeys] = useState<ApiKeys>({
    STRIPE_PUBLIC_KEY: "",
    STRIPE_SECRET_KEY: "",
    MERCADOPAGO_PUBLIC_KEY: "",
    MERCADOPAGO_ACCESS_TOKEN: "",
  });
  const [showSecretKeys, setShowSecretKeys] = useState({
    STRIPE_SECRET_KEY: false,
    MERCADOPAGO_ACCESS_TOKEN: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Check if user is admin
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      setLocation("/admin/login");
    }
    
    // Load current API keys
    loadApiKeys();
  }, [setLocation]);

  const loadApiKeys = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/admin/api-keys");
      if (!response.ok) throw new Error("Failed to load API keys");
      
      const data = await response.json();
      setApiKeys({
        STRIPE_PUBLIC_KEY: data.STRIPE_PUBLIC_KEY || "",
        STRIPE_SECRET_KEY: data.STRIPE_SECRET_KEY || "",
        MERCADOPAGO_PUBLIC_KEY: data.MERCADOPAGO_PUBLIC_KEY || "",
        MERCADOPAGO_ACCESS_TOKEN: data.MERCADOPAGO_ACCESS_TOKEN || "",
      });
    } catch (err) {
      setError("Error al cargar las claves API");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      const response = await fetch("/api/admin/api-keys", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiKeys),
      });
      
      if (!response.ok) throw new Error("Failed to save API keys");
      
      const data = await response.json();
      setSuccess(data.message);
      
      // Reload the keys to show the masked values
      await loadApiKeys();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError("Error al guardar las claves API");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (key: keyof ApiKeys, value: string) => {
    setApiKeys(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const toggleSecretKeyVisibility = (key: keyof typeof showSecretKeys) => {
    setShowSecretKeys(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setLocation("/admin/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando configuración...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Administrador</span>
            <Button variant="outline" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Admin Navigation */}
      <AdminNavigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Key className="h-6 w-6 text-blue-600" />
                <CardTitle>Gestión de Claves API</CardTitle>
              </div>
              <CardDescription>
                Configura las claves de API para los servicios de pago. Las claves secretas se almacenan de forma segura.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              {success && (
                <Alert className="bg-green-50 border-green-200">
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-4">
                {/* Stripe Keys */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3 text-blue-600">Stripe</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="stripe-public-key">Clave Pública (Publishable Key)</Label>
                      <Input
                        id="stripe-public-key"
                        value={apiKeys.STRIPE_PUBLIC_KEY}
                        onChange={(e) => handleInputChange("STRIPE_PUBLIC_KEY", e.target.value)}
                        placeholder="pk_test_..."
                      />
                      <p className="text-sm text-muted-foreground">
                        Comienza con pk_test_ (sandbox) o pk_live_ (producción)
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="stripe-secret-key">Clave Secreta (Secret Key)</Label>
                      <div className="relative">
                        <Input
                          id="stripe-secret-key"
                          type={showSecretKeys.STRIPE_SECRET_KEY ? "text" : "password"}
                          value={apiKeys.STRIPE_SECRET_KEY}
                          onChange={(e) => handleInputChange("STRIPE_SECRET_KEY", e.target.value)}
                          placeholder="sk_test_..."
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2"
                          onClick={() => toggleSecretKeyVisibility("STRIPE_SECRET_KEY")}
                        >
                          {showSecretKeys.STRIPE_SECRET_KEY ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Comienza con sk_test_ (sandbox) o sk_live_ (producción)
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* MercadoPago Keys */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3 text-blue-600">MercadoPago</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="mercadopago-public-key">Clave Pública</Label>
                      <Input
                        id="mercadopago-public-key"
                        value={apiKeys.MERCADOPAGO_PUBLIC_KEY}
                        onChange={(e) => handleInputChange("MERCADOPAGO_PUBLIC_KEY", e.target.value)}
                        placeholder="TEST-..."
                      />
                      <p className="text-sm text-muted-foreground">
                        Para pruebas comienza con TEST-, para producción comienza con APP_USR-
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="mercadopago-access-token">Access Token</Label>
                      <div className="relative">
                        <Input
                          id="mercadopago-access-token"
                          type={showSecretKeys.MERCADOPAGO_ACCESS_TOKEN ? "text" : "password"}
                          value={apiKeys.MERCADOPAGO_ACCESS_TOKEN}
                          onChange={(e) => handleInputChange("MERCADOPAGO_ACCESS_TOKEN", e.target.value)}
                          placeholder="TEST-..."
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2"
                          onClick={() => toggleSecretKeyVisibility("MERCADOPAGO_ACCESS_TOKEN")}
                        >
                          {showSecretKeys.MERCADOPAGO_ACCESS_TOKEN ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Para pruebas comienza con TEST-, para producción comienza con APP_USR-
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button 
                    onClick={handleSave} 
                    disabled={saving}
                    className="w-full"
                  >
                    {saving ? "Guardando..." : "Guardar Cambios"}
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2 text-center">
                    Los cambios se aplicarán inmediatamente después de guardar
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}