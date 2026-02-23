import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { useIsAdmin } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, User, LogOut, UtensilsCrossed, ChefHat } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { isAdmin } = useIsAdmin();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = itemCount();

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href}>
      <span className={`cursor-pointer text-sm font-medium transition-colors hover:text-primary ${location === href ? 'text-primary font-bold' : 'text-foreground/80'}`}>
        {children}
      </span>
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="p-2 bg-primary rounded-full text-primary-foreground">
                <UtensilsCrossed size={20} />
              </div>
              <span className="text-xl font-display font-bold text-foreground tracking-tight">
                Gourmet Catering
              </span>
            </div>
          </Link>
          
          <div className="hidden md:flex gap-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/menu">Menu</NavLink>
            {user && (
              <>
                <NavLink href="/profile">My Profile</NavLink>
                <NavLink href="/orders">My Orders</NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink href="/admin/products">Admin Dashboard</NavLink>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center border-2 border-background">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  {user.profileImageUrl ? (
                    <img src={user.profileImageUrl} alt="Profile" className="h-8 w-8 rounded-full border border-border" />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.firstName} {user.lastName}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer w-full flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    <span>My Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders" className="cursor-pointer w-full flex items-center">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    <span>My Orders</span>
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin/products" className="cursor-pointer w-full flex items-center">
                      <ChefHat className="mr-2 h-4 w-4" />
                      <span>Admin Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => logout()} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild size="sm" variant="ghost" className="hidden md:inline-flex">
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild size="sm" className="hidden md:inline-flex">
                <Link href="/login">Register</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" onClick={() => setIsOpen(false)}><span className="text-lg font-medium">Home</span></Link>
                <Link href="/menu" onClick={() => setIsOpen(false)}><span className="text-lg font-medium">Menu</span></Link>
                {user && (
                  <Link href="/orders" onClick={() => setIsOpen(false)}><span className="text-lg font-medium">My Orders</span></Link>
                )}
                {isAdmin && (
                   <Link href="/admin/products" onClick={() => setIsOpen(false)}><span className="text-lg font-medium text-primary">Admin Dashboard</span></Link>
                )}
                {!user ? (
                  <Button asChild className="w-full mt-4">
                    <Link href="/login">Log In</Link>
                  </Button>
                ) : (
                  <Button variant="destructive" onClick={() => logout()} className="w-full mt-4">
                    Log Out
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
