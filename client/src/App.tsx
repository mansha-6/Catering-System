import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { useIsAdmin } from "@/hooks/use-admin";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Menu from "@/pages/Menu";
import Cart from "@/pages/Cart";
import Orders from "@/pages/Orders";
import Profile from "@/pages/Profile";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminOrders from "@/pages/admin/AdminOrders";

function Router() {
  const { user, isLoading } = useAuth();
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();

  if (isLoading || isAdminLoading) {
    return null;
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Customer Dashboard Routes */}
      <Route path="/menu" component={Menu} />
      <Route path="/cart" component={Cart} />
      <Route path="/orders">
        {!user ? <Redirect to="/" /> : <Orders />}
      </Route>
      <Route path="/profile">
        {!user ? <Redirect to="/" /> : <Profile />}
      </Route>
      
      {/* Admin Dashboard Routes */}
      <Route path="/admin/products">
        {!isAdmin ? <Redirect to="/" /> : <AdminProducts />}
      </Route>
      <Route path="/admin/orders">
        {!isAdmin ? <Redirect to="/" /> : <AdminOrders />}
      </Route>
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
