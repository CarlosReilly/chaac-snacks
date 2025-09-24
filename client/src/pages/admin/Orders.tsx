import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import AdminNavigation from "@/components/admin/Navigation";

// Mock order data
const mockOrders = [
  { 
    id: "ORD-001", 
    customerName: "Juan Pérez", 
    customerEmail: "juan.perez@example.com",
    customerPhone: "9991234567",
    date: "2023-05-15", 
    total: 125.50, 
    status: "Pendiente",
    items: [
      { name: "Patitas de Pollo", quantity: 2, price: 45.00 },
      { name: "Molleja de Pollo", quantity: 1, price: 38.00 }
    ]
  },
  { 
    id: "ORD-002", 
    customerName: "María García", 
    customerEmail: "maria.garcia@example.com",
    customerPhone: "9999876543",
    date: "2023-05-14", 
    total: 89.99, 
    status: "Enviado",
    items: [
      { name: "Hígado de Pollo", quantity: 1, price: 42.00 },
      { name: "Patitas de Pollo", quantity: 1, price: 45.00 }
    ]
  },
  { 
    id: "ORD-003", 
    customerName: "Carlos López", 
    customerEmail: "carlos.lopez@example.com",
    customerPhone: "9995556677",
    date: "2023-05-13", 
    total: 210.75, 
    status: "Entregado",
    items: [
      { name: "Molleja de Pollo", quantity: 3, price: 38.00 },
      { name: "Hígado de Pollo", quantity: 2, price: 42.00 }
    ]
  },
  { 
    id: "ORD-004", 
    customerName: "Ana Martínez", 
    customerEmail: "ana.martinez@example.com",
    customerPhone: "9991112233",
    date: "2023-05-12", 
    total: 65.25, 
    status: "Pendiente",
    items: [
      { name: "Hígado de Pollo", quantity: 1, price: 42.00 },
      { name: "Patitas de Pollo", quantity: 1, price: 45.00 }
    ]
  },
  { 
    id: "ORD-005", 
    customerName: "Roberto Sánchez", 
    customerEmail: "roberto.sanchez@example.com",
    customerPhone: "9994445566",
    date: "2023-05-11", 
    total: 150.00, 
    status: "Enviado",
    items: [
      { name: "Patitas de Pollo", quantity: 2, price: 45.00 },
      { name: "Molleja de Pollo", quantity: 1, price: 38.00 }
    ]
  },
  { 
    id: "ORD-006", 
    customerName: "Laura Torres", 
    customerEmail: "laura.torres@example.com",
    customerPhone: "9997778899",
    date: "2023-05-10", 
    total: 95.30, 
    status: "Entregado",
    items: [
      { name: "Hígado de Pollo", quantity: 1, price: 42.00 },
      { name: "Hígado de Pollo", quantity: 2, price: 42.00 }
    ]
  },
  { 
    id: "ORD-007", 
    customerName: "Miguel Ruiz", 
    customerEmail: "miguel.ruiz@example.com",
    customerPhone: "9993334455",
    date: "2023-05-09", 
    total: 175.80, 
    status: "Pendiente",
    items: [
      { name: "Molleja de Pollo", quantity: 3, price: 38.00 },
      { name: "Patitas de Pollo", quantity: 1, price: 45.00 }
    ]
  },
  { 
    id: "ORD-008", 
    customerName: "Sofía Hernández", 
    customerEmail: "sofia.hernandez@example.com",
    customerPhone: "9996667788",
    date: "2023-05-08", 
    total: 200.00, 
    status: "Enviado",
    items: [
      { name: "Patitas de Pollo", quantity: 3, price: 45.00 },
      { name: "Hígado de Pollo", quantity: 1, price: 42.00 }
    ]
  },
];

const statusColors = {
  "Pendiente": "bg-yellow-100 text-yellow-800",
  "Enviado": "bg-blue-100 text-blue-800",
  "Entregado": "bg-green-100 text-green-800",
};

const statusOptions = [
  { value: "Pendiente", label: "Pendiente" },
  { value: "Enviado", label: "Enviado" },
  { value: "Entregado", label: "Entregado" },
];

export default function OrderManagement() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [orders, setOrders] = useState(mockOrders);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newStatus, setNewStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is admin
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setLocation("/admin/login");
  };

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setIsDialogOpen(true);
  };

  const handleStatusChange = async () => {
    if (!selectedOrder || !newStatus) {
      toast({
        title: "Error",
        description: "Por favor, selecciona un estado válido.",
        variant: "destructive"
      });
      return;
    }
    
    if (selectedOrder.status === newStatus) {
      toast({
        title: "Información",
        description: "El pedido ya tiene ese estado."
      });
      setIsDialogOpen(false);
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setOrders(prev => prev.map(order => 
        order.id === selectedOrder.id 
          ? { ...order, status: newStatus }
          : order
      ));
      
      toast({
        title: "Estado actualizado",
        description: `El estado del pedido #${selectedOrder.id} se ha actualizado a ${newStatus}.`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Ocurrió un error al actualizar el estado. Por favor, inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Pedidos</h1>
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
        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Pedidos</CardTitle>
            <CardDescription>
              Gestiona todos los pedidos de tu tienda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>${order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[order.status as keyof typeof statusColors]}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleViewOrder(order)}
                      >
                        Ver detalles
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Order Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Detalles del Pedido #{selectedOrder?.id}</DialogTitle>
              <DialogDescription>
                Información completa del pedido
              </DialogDescription>
            </DialogHeader>
            {selectedOrder && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Información del Cliente</h3>
                    <p><span className="font-medium">Nombre:</span> {selectedOrder.customerName}</p>
                    <p><span className="font-medium">Email:</span> {selectedOrder.customerEmail}</p>
                    <p><span className="font-medium">Teléfono:</span> {selectedOrder.customerPhone}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Información del Pedido</h3>
                    <p><span className="font-medium">Fecha:</span> {selectedOrder.date}</p>
                    <p><span className="font-medium">Total:</span> ${selectedOrder.total.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <span className="font-medium mr-2">Estado:</span>
                      <Select value={newStatus} onValueChange={setNewStatus} disabled={isLoading}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Seleccionar estado" />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Productos</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Precio Unitario</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrder.items.map((item: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>${item.price.toFixed(2)}</TableCell>
                          <TableCell>${(item.quantity * item.price).toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isLoading}>
                Cerrar
              </Button>
              <Button onClick={handleStatusChange} disabled={isLoading}>
                {isLoading ? "Actualizando..." : "Actualizar Estado"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}