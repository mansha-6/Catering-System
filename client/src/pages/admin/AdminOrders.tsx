import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useOrders, useUpdateOrderStatus } from "@/hooks/use-orders";
import { useIsAdmin } from "@/hooks/use-admin";
import { useLocation, Link } from "wouter";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function AdminOrders() {
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: orders, isLoading: isOrdersLoading } = useOrders();
  const updateStatus = useUpdateOrderStatus();
  const [, setLocation] = useLocation();

  if (isAdminLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  
  if (!isAdmin) {
    setLocation("/");
    return null;
  }

  const getStatusColor = (status: string) => {
    switch(status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      case 'preparing': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />
      
      <main className="container px-4 py-12 flex-grow">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
          <div className="flex gap-4 mt-2">
            <Link href="/admin/products" className="text-muted-foreground hover:text-primary transition-colors">Products</Link>
            <Link href="/admin/orders" className="text-primary font-bold border-b-2 border-primary">Orders</Link>
          </div>
        </div>

        {isOrdersLoading ? (
           <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer ID</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead>Update Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders?.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.id}</TableCell>
                    <TableCell>{order.createdAt ? format(new Date(order.createdAt), 'MMM d, yyyy HH:mm') : 'N/A'}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{order.userId}</TableCell>
                    <TableCell className="font-bold">${(order.totalAmount / 100).toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select 
                        defaultValue={order.status}
                        onValueChange={(val) => updateStatus.mutate({ id: order.id, status: val })}
                      >
                        <SelectTrigger className="w-[140px] h-8 text-xs">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="preparing">Preparing</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
