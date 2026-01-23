import { db } from "./db";
import { 
  products, orders, orderItems, userRoles,
  type Product, type InsertProduct, 
  type Order, type CreateOrderRequest,
  type UserRole, users
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: number): Promise<void>;

  // Orders
  getOrders(userId?: string): Promise<(Order & { items: any[] })[]>;
  createOrder(userId: string, order: CreateOrderRequest): Promise<Order>;
  updateOrderStatus(id: number, status: string): Promise<Order | undefined>;

  // Roles
  getUserRole(userId: string): Promise<string>;
  setUserRole(userId: string, role: string): Promise<UserRole>;
  
  // Seeding
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Products
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  // Orders
  async getOrders(userId?: string): Promise<(Order & { items: any[] })[]> {
    let query = db.select().from(orders).orderBy(desc(orders.createdAt));
    
    if (userId) {
      // @ts-ignore - dynamic query building
      query = query.where(eq(orders.userId, userId));
    }

    const orderList = await query;
    
    // Fetch items for each order (could be optimized with join)
    const ordersWithItems = await Promise.all(orderList.map(async (order) => {
      const items = await db
        .select({
          id: orderItems.id,
          quantity: orderItems.quantity,
          price: orderItems.price,
          productName: products.name,
          productId: products.id
        })
        .from(orderItems)
        .innerJoin(products, eq(orderItems.productId, products.id))
        .where(eq(orderItems.orderId, order.id));
      
      return { ...order, items };
    }));

    return ordersWithItems;
  }

  async createOrder(userId: string, orderReq: CreateOrderRequest): Promise<Order> {
    // Calculate total
    let totalAmount = 0;
    
    // Create order
    const [order] = await db.insert(orders).values({
      userId,
      status: "pending",
      totalAmount: 0 // placeholder, will update
    }).returning();

    // Create items and sum total
    for (const item of orderReq.items) {
      const product = await this.getProduct(item.productId);
      if (product) {
        const price = product.price;
        totalAmount += price * item.quantity;
        
        await db.insert(orderItems).values({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: price
        });
      }
    }

    // Update total
    const [updatedOrder] = await db.update(orders)
      .set({ totalAmount })
      .where(eq(orders.id, order.id))
      .returning();
      
    return updatedOrder;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order | undefined> {
    const [order] = await db.update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    return order;
  }

  // Roles
  async getUserRole(userId: string): Promise<string> {
    const [roleRecord] = await db.select().from(userRoles).where(eq(userRoles.userId, userId));
    if (roleRecord) return roleRecord.role;
    
    // If no role record, check if it's the first user ever, make them admin
    /*
    const allUsers = await db.select().from(users);
    if (allUsers.length === 1 && allUsers[0].id === userId) {
      await this.setUserRole(userId, 'admin');
      return 'admin';
    }
    */
    return 'user';
  }

  async setUserRole(userId: string, role: string): Promise<UserRole> {
    const [newRole] = await db.insert(userRoles)
      .values({ userId, role })
      .onConflictDoUpdate({
        target: userRoles.userId,
        set: { role }
      })
      .returning();
    return newRole;
  }

  async seedData() {
    // Seed some products if none exist
    const existing = await this.getProducts();
    if (existing.length === 0) {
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
}

export const storage = new DatabaseStorage();
