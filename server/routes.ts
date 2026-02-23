import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
// ...existing code...

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ...existing code...

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);
    
    // Admin check
    // const role = await storage.getUserRole((req.user as any).claims.sub);
    // if (role !== 'admin') return res.status(401).json({ message: "Admin access required" });

    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
       if (err instanceof z.ZodError) {
          return res.status(400).json({
            message: err.errors[0].message,
            field: err.errors[0].path.join('.'),
          });
        }
        throw err;
    }
  });

  app.put(api.products.update.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);

    // Admin check
    // const role = await storage.getUserRole((req.user as any).claims.sub);
    // if (role !== 'admin') return res.status(401).json({ message: "Admin access required" });

    try {
      const input = api.products.update.input.parse(req.body);
      const product = await storage.updateProduct(req.params.id, input);
      res.json(product);
    } catch (err) {
        if (err instanceof z.ZodError) {
          return res.status(400).json({
            message: err.errors[0].message,
            field: err.errors[0].path.join('.'),
          });
        }
        throw err;
    }
  });

  app.delete(api.products.delete.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);

    // Admin check
    // const role = await storage.getUserRole((req.user as any).claims.sub);
    // if (role !== 'admin') return res.status(401).json({ message: "Admin access required" });

    await storage.deleteProduct(req.params.id);
    res.sendStatus(204);
  });

  // Orders
  app.get(api.orders.list.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);
    // const userId = (req.user as any).claims.sub;
    const userId = "temp-user-1";
    
    const role = await storage.getUserRole(userId);
    
    if (role === 'admin') {
      // Admin sees all
      const orders = await storage.getOrders();
      res.json(orders);
    } else {
      // User sees own
      const orders = await storage.getOrders(userId);
      res.json(orders);
    }
  });

  app.post(api.orders.create.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);
    // const userId = (req.user as any).claims.sub;
    const userId = "temp-user-1";

    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(userId, input);
      res.status(201).json(order);
    } catch (err) {
        if (err instanceof z.ZodError) {
          return res.status(400).json({
            message: err.errors[0].message,
            field: err.errors[0].path.join('.'),
          });
        }
        throw err;
    }
  });

  app.patch(api.orders.updateStatus.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);
    // const userId = (req.user as any).claims.sub;
    const userId = "temp-user-1";
    
    // Admin check
    // const role = await storage.getUserRole(userId);
    // if (role !== 'admin') return res.status(401).json({ message: "Admin access required" });

    const status = req.body.status;
    const order = await storage.updateOrderStatus(req.params.id, status);
    if (!order) return res.status(404).json({ message: "Order not found" });
    
    res.json(order);
  });

  // Admin check helper
  app.get(api.admin.check.path, async (req, res) => {
    // if (!req.isAuthenticated()) return res.json({ isAdmin: false });
    // const userId = (req.user as any).claims.sub;
    const userId = "temp-user-1";
    const role = await storage.getUserRole(userId);
    res.json({ isAdmin: role === 'admin' });
  });

  // Simple auto-admin for first user/demo
  // In a real app, this would be more secure. 
  // Here, if user sends a secret code or if no admins exist, we make them admin.
  // For simplicity, let's just make a route to claim admin for testing:
  app.post("/api/admin/claim", async (req, res) => {
    // if (!req.isAuthenticated()) return res.sendStatus(401);
    // const userId = (req.user as any).claims.sub;
    const userId = "temp-user-1";
    await storage.setUserRole(userId, 'admin');
    res.json({ message: "You are now admin" });
  });

  app.post("/api/admin/unclaim", async (req, res) => {
    const userId = "temp-user-1";
    await storage.setUserRole(userId, 'user');
    res.json({ message: "Admin privileges revoked" });
  });
  
  // Seed data
  await storage.seedData();

  return httpServer;
}
