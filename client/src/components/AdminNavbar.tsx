import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard, Package, ShoppingBag, UserPlus, Home } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminNavbar() {
  const { logout, user } = useAuth();
  const [location] = useLocation();

  const NavLink = ({ href, icon: Icon, children }: { href: string; icon: any; children: React.ReactNode }) => (
    <Link href={href}>
      <span className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
        location === href 
          ? 'bg-primary text-primary-foreground font-medium' 
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}>
        <Icon size={18} />
        {children}
      </span>
    </Link>
  );

  return (
    <nav className="border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <span className="text-lg font-bold block leading-none">Admin Panel</span>
              <span className="text-xs text-muted-foreground">Gourmet Catering</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <NavLink href="/" icon={Home}>Website Home</NavLink>
            <NavLink href="/admin/products" icon={Package}>Products / Upload</NavLink>
            <NavLink href="/admin/orders" icon={ShoppingBag}>View Orders</NavLink>
            <NavLink href="/login" icon={UserPlus}>New Admin/User</NavLink>
          </div>
        </div>

        <div className="flex items-center gap-4">
           {user && (
            <div className="text-sm text-right hidden md:block">
                <p className="font-medium">{user.firstName}</p>
                <p className="text-xs text-muted-foreground">Admin</p>
            </div>
           )}
           <Button variant="outline" size="sm" onClick={() => logout()} className="gap-2">
             <LogOut size={16} />
             Logout
           </Button>
        </div>
      </div>
    </nav>
  );
}
