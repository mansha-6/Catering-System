import { AdminNavbar } from "@/components/AdminNavbar";
import { Footer } from "@/components/Footer";
import { useProducts, useCreateProduct, useDeleteProduct, useUpdateProduct } from "@/hooks/use-products";
import { useIsAdmin } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema, type InsertProduct, type Product } from "@shared/schema";
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ObjectUploader } from "@/components/ObjectUploader";
import { Pencil, Trash2, Plus, UploadCloud, Loader2 } from "lucide-react";

export default function AdminProducts() {
  const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: products, isLoading: isProductsLoading } = useProducts();
  const deleteMutation = useDeleteProduct();
  const [, setLocation] = useLocation();

  if (isAdminLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  
  if (!isAdmin) {
    setLocation("/");
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <AdminNavbar />
      
      <main className="container px-4 py-12 flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Product Management</h1>
            <p className="text-muted-foreground">Manage your menu items, prices, and availability.</p>
          </div>
          <ProductDialog />
        </div>

        {isProductsLoading ? (
           <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[80px]">Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products?.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="h-10 w-10 rounded-md overflow-hidden bg-gray-100">
                        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>${(product.price / 100).toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {product.available ? 'Active' : 'Unavailable'}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <ProductDialog product={product} />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this product?')) {
                              deleteMutation.mutate(product.id);
                            }
                          }}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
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

function ProductDialog({ product }: { product?: Product }) {
  const [open, setOpen] = useState(false);
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const [imageUrl, setImageUrl] = useState(product?.imageUrl || "");

  const form = useForm<InsertProduct>({
    resolver: zodResolver(insertProductSchema),
    defaultValues: product ? {
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      available: product.available,
    } : {
      name: "",
      description: "",
      price: 0,
      category: "Main Course",
      imageUrl: "",
      available: true,
    }
  });

  // Update form values when imageUrl changes
  useEffect(() => {
    form.setValue("imageUrl", imageUrl);
  }, [imageUrl, form]);

  const onSubmit = (data: InsertProduct) => {
    if (product) {
      updateMutation.mutate({ id: product.id, ...data }, {
        onSuccess: () => setOpen(false)
      });
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setOpen(false);
          form.reset();
          setImageUrl("");
        }
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {product ? (
          <Button variant="ghost" size="icon"><Pencil size={16} /></Button>
        ) : (
          <Button className="gap-2">
            <Plus size={16} /> Add Product
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Name</label>
                <Input {...form.register("name")} placeholder="Truffle Risotto" />
                {form.formState.errors.name && <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>}
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Category</label>
                <Select 
                  onValueChange={(val) => form.setValue("category", val)} 
                  defaultValue={product?.category || "Main Course"}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Appetizers">Appetizers</SelectItem>
                    <SelectItem value="Main Course">Main Course</SelectItem>
                    <SelectItem value="Desserts">Desserts</SelectItem>
                    <SelectItem value="Beverages">Beverages</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Price (in cents)</label>
                <Input 
                  type="number" 
                  {...form.register("price", { valueAsNumber: true })} 
                  placeholder="2500 for $25.00" 
                />
                <p className="text-xs text-muted-foreground mt-1">Enter 2500 for $25.00</p>
              </div>

               <div>
                <label className="text-sm font-medium mb-1 block">Status</label>
                <Select 
                   onValueChange={(val) => form.setValue("available", val === "true")} 
                   defaultValue={product?.available ? "true" : "false"}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Available</SelectItem>
                    <SelectItem value="false">Sold Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
                <div>
                 <label className="text-sm font-medium mb-1 block">Product Image URL</label>
                 <Input {...form.register("imageUrl")} placeholder="https://example.com/image.jpg" 
                    onChange={(e) => setImageUrl(e.target.value)}
                 />
                 {imageUrl && (
                    <div className="mt-2 relative group rounded-lg overflow-hidden border border-border">
                        <img src={imageUrl} alt="Preview" className="w-full h-40 object-cover" />
                    </div>
                )}
               </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Description</label>
                <Textarea {...form.register("description")} className="h-32" placeholder="Describe the dish..." />
                {form.formState.errors.description && <p className="text-red-500 text-xs mt-1">{form.formState.errors.description.message}</p>}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? "Save Changes" : "Create Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
