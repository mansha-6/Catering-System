import { 
  type Product, type InsertProduct, 
  type Order, type CreateOrderRequest,
  type UserRole
} from "@shared/schema";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Orders
  getOrders(userId?: string): Promise<(Order & { items: any[] })[]>;
  createOrder(userId: string, order: CreateOrderRequest): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // Roles
  getUserRole(userId: string): Promise<string>;
  setUserRole(userId: string, role: string): Promise<UserRole>;
  
  // Seeding
  seedData(): Promise<void>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, any>; // Simplified generic item
  private userRoles: Map<string, string>;
  
  private currentProductId: number;
  private currentOrderId: number;
  private currentOrderItemId: number;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.userRoles = new Map();
    
    this.currentProductId = 1;
    this.currentOrderId = 1;
    this.currentOrderItemId = 1;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => {
        if (a.createdAt && b.createdAt) {
            return b.createdAt.getTime() - a.createdAt.getTime();
        }
        return b.id.localeCompare(a.id);
    });
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = String(this.currentProductId++);
    const product: Product = {
      ...insertProduct,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product> {
    const product = await this.getProduct(id);
    if (!product) throw new Error("Product not found");
    
    // We update fields
    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<void> {
    this.products.delete(id);
  }

  // Orders
  async getOrders(userId?: string): Promise<(Order & { items: any[] })[]> {
    const allOrders = Array.from(this.orders.values());
    const filtered = userId ? allOrders.filter(o => o.userId === userId) : allOrders;
    
    // Sort desc
    filtered.sort((a,b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));

    // Attach items
    const results = [];
    for (const order of filtered) {
        const items = Array.from(this.orderItems.values()).filter(item => item.orderId === order.id);
        const itemsWithProduct = items.map(item => {
           const product = this.products.get(item.productId);
            return {
                ...item,
                productName: product?.name || "Unknown",
                productId: item.productId 
            }
        });
        results.push({ ...order, items: itemsWithProduct });
    }
    return results;
  }

  async createOrder(userId: string, orderReq: CreateOrderRequest): Promise<Order> {
    const id = String(this.currentOrderId++);
    const order: Order = {
        id,
        userId,
        status: "pending",
        totalAmount: 0,
        createdAt: new Date()
    };

    let totalAmount = 0;
    // Process items
    for (const item of orderReq.items) {
        const product = await this.getProduct(item.productId);
        if (product) {
            const price = product.price;
            totalAmount += price * item.quantity;
            
            const itemId = String(this.currentOrderItemId++);
            this.orderItems.set(itemId, {
                id: itemId,
                orderId: id,
                productId: item.productId,
                quantity: item.quantity,
                price: price
            });
        }
    }
    
    order.totalAmount = totalAmount;
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    order.status = status;
    this.orders.set(id, order);
    return order;
  }

  // Roles
  async getUserRole(userId: string): Promise<string> {
    return this.userRoles.get(userId) || 'user';
  }

  async setUserRole(userId: string, role: string): Promise<UserRole> {
    this.userRoles.set(userId, role);
    return { userId, role };
  }

  async seedData() {
    if (this.products.size > 0) return;

    await this.createProduct({
        name: "Vegetable Biryani",
        description: "Aromatic basmati rice cooked with fresh vegetables and exotic spices. Served with raita.",
        price: 1200, // $12.00
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
        category: "Main Course",
        available: true
      });
      await this.createProduct({
        name: "Butter Chicken",
        description: "Tender chicken pieces simmered in a rich, creamy tomato sauce.",
        price: 1500, // $15.00
        imageUrl: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80",
        category: "Main Course",
        available: true
      });
      await this.createProduct({
        name: "Paneer Tikka",
        description: "Marinated cottage cheese cubes grilled to perfection.",
        price: 900, // $9.00
        imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80",
        category: "Starters",
        available: true
      });
       await this.createProduct({
        name: "Samosa Platter",
        description: "Crispy pastry filled with spiced potatoes and peas. Served with mint chutney.",
        price: 600, // $6.00
        imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
        category: "Starters",
        available: true
      });
      await this.createProduct({
        name: "Gulab Jamun",
        description: "Soft milk solids dumplings dipped in rose flavored sugar syrup.",
        price: 500, // $5.00
        imageUrl: "https://images.unsplash.com/photo-1593701478446-42ee3217d8e6?w=800&q=80",
        category: "Desserts",
        available: true
      });
  }
}

export const storage = new MemStorage();
