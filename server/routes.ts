import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth FIRST
  await setupAuth(app);
  registerAuthRoutes(app);

  // === Products ===
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const products = await storage.getProducts(category);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  // Admin Routes - Protect with isAuthenticated
  app.post(api.products.create.path, isAuthenticated, async (req, res) => {
    // For now, allow any logged-in user to be admin. 
    // In production, check for specific email or role.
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

  app.put(api.products.update.path, isAuthenticated, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.products.update.input.parse(req.body);
      const updated = await storage.updateProduct(id, input);
      if (!updated) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(updated);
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

  app.delete(api.products.delete.path, isAuthenticated, async (req, res) => {
    const success = await storage.deleteProduct(Number(req.params.id));
    if (!success) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(204).send();
  });

  // === Orders ===
  app.post(api.orders.create.path, async (req, res) => {
    try {
      // Custom parsing because items array needs to be separated from order details
      const input = api.orders.create.input.parse(req.body);
      
      const { items, ...orderDetails } = input;
      
      // Calculate total amount on backend to be safe
      let calculatedTotal = 0;
      const orderItemsToInsert = [];

      for (const item of items) {
        const product = await storage.getProduct(item.productId);
        if (!product) {
          return res.status(400).json({ message: `Product ${item.productId} not found` });
        }
        const price = Number(product.price);
        calculatedTotal += price * item.quantity;
        
        orderItemsToInsert.push({
          productId: item.productId,
          quantity: item.quantity,
          price: price.toString(), // Store as string for decimal type
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize
        });
      }

      const order = await storage.createOrder({
        ...orderDetails,
        totalAmount: calculatedTotal.toString(),
        status: 'pending'
      }, orderItemsToInsert as any); // Type casting for simplicity here

      res.status(201).json({ orderId: order.id });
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

  // Admin: View Orders
  app.get(api.orders.list.path, isAuthenticated, async (req, res) => {
    const orders = await storage.getOrders();
    res.json(orders);
  });

  // Admin: Update Order Status
  app.patch(api.orders.updateStatus.path, isAuthenticated, async (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;
    const updated = await storage.updateOrderStatus(id, status);
    if (!updated) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(updated);
  });

  return httpServer;
}

// Seed Function
async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    console.log("Seeding database...");
    
    // Abayas
    await storage.createProduct({
      name: "Elegant Black Abaya",
      description: "A timeless black abaya with intricate embroidery on the sleeves. Made from high-quality nidha fabric.",
      price: "450.00",
      category: "Abayas",
      images: ["https://placehold.co/600x800?text=Black+Abaya"],
      colors: ["Black", "Navy"],
      sizes: ["S", "M", "L", "XL"],
      inStock: true
    });

    await storage.createProduct({
      name: "Rose Pink Abaya",
      description: "Soft pink abaya with pearl details. Perfect for special occasions.",
      price: "500.00",
      category: "Abayas",
      images: ["https://placehold.co/600x800?text=Pink+Abaya"],
      colors: ["Pink", "Dusty Rose"],
      sizes: ["S", "M", "L"],
      inStock: true
    });

    // Khimars
    await storage.createProduct({
      name: "Double Layer Khimar - Beige",
      description: "Breathable double layer chiffon khimar in beige. Provides excellent coverage.",
      price: "150.00",
      category: "Khimars",
      images: ["https://placehold.co/600x800?text=Beige+Khimar"],
      colors: ["Beige", "Black", "White"],
      sizes: ["One Size"],
      inStock: true
    });
    
    // Sets
    await storage.createProduct({
      name: "Modesty Set - Olive",
      description: "Complete set including abaya, matching khimar, and niqab. Made from premium crepe.",
      price: "650.00",
      category: "Sets",
      images: ["https://placehold.co/600x800?text=Olive+Set"],
      colors: ["Olive", "Black"],
      sizes: ["S", "M", "L", "XL"],
      inStock: true
    });

    console.log("Database seeded successfully!");
  }
}

// Call seed after a slight delay to ensure DB connection
setTimeout(seedDatabase, 2000);
