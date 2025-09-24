import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertOrderSchema } from "@shared/schema";
import { z } from "zod";
import { paymentService } from "./paymentService";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Extend express session interface
declare module "express-session" {
  interface SessionData {
    id: string;
  }
}

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to update environment variables in .env file
function updateEnvVariable(key: string, value: string): void {
  const envPath = path.resolve(__dirname, "../.env");
  let envContent = fs.readFileSync(envPath, "utf8");
  
  // Check if the key already exists
  if (envContent.includes(`${key}=`)) {
    // Update existing key
    const regex = new RegExp(`${key}=.+`, "g");
    envContent = envContent.replace(regex, `${key}=${value}`);
  } else {
    // Add new key
    envContent += `\n${key}=${value}`;
  }
  
  fs.writeFileSync(envPath, envContent, "utf8");
  
  // Also update process.env for immediate use
  process.env[key] = value;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.get("/api/products/category/:category", async (req, res) => {
    try {
      const products = await storage.getProductsByCategory(req.params.category);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products by category" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(productData);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid product data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const updates = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, updates);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid product data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Order routes
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid order data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.put("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || typeof status !== "string") {
        return res.status(400).json({ error: "Status is required and must be a string" });
      }
      
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  // Contact form route
  app.post("/api/contact", async (req, res) => {
    try {
      const contactSchema = z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        company: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(1),
        inquiryType: z.string()
      });

      const contactData = contactSchema.parse(req.body);
      
      // For now, just log the contact data
      // In production, this would send an email
      console.log("Contact form submission:", contactData);
      
      res.json({ 
        success: true, 
        message: "Gracias por tu mensaje. Te contactaremos pronto." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid contact data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to submit contact form" });
    }
  });

  // Cart routes
  app.get("/api/cart", async (req, res) => {
    try {
      if (!req.session.id) {
        // Generate session ID if not exists
        req.session.id = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      }

      let cart = await storage.getCart(req.session.id);
      if (!cart) {
        cart = await storage.createCart(req.session.id, "retail");
      }

      const items = await storage.getCartItems(cart.id);
      
      res.json({
        cart,
        items: items.map(item => ({
          id: item.id,
          quantity: item.quantity,
          product: item.product
        }))
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart/items", async (req, res) => {
    try {
      const itemSchema = z.object({
        productId: z.string(),
        quantity: z.number().min(1).default(1)
      });

      const { productId, quantity } = itemSchema.parse(req.body);

      if (!req.session.id) {
        req.session.id = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      }

      let cart = await storage.getCart(req.session.id);
      if (!cart) {
        cart = await storage.createCart(req.session.id, "retail");
      }

      // Verify product exists
      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const cartItem = await storage.addCartItem(cart.id, productId, quantity);
      res.status(201).json(cartItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid cart item data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to add item to cart" });
    }
  });

  app.put("/api/cart/items/:productId", async (req, res) => {
    try {
      const { quantity } = z.object({ quantity: z.number().min(0) }).parse(req.body);

      if (!req.session.id) {
        return res.status(400).json({ error: "No active session" });
      }

      const cart = await storage.getCart(req.session.id);
      if (!cart) {
        return res.status(404).json({ error: "Cart not found" });
      }

      if (quantity === 0) {
        // Remove item if quantity is 0
        const deleted = await storage.removeCartItem(cart.id, req.params.productId);
        if (!deleted) {
          return res.status(404).json({ error: "Cart item not found" });
        }
        res.status(204).send();
      } else {
        // Update item quantity
        const cartItem = await storage.updateCartItem(cart.id, req.params.productId, quantity);
        if (!cartItem) {
          return res.status(404).json({ error: "Cart item not found" });
        }
        res.json(cartItem);
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid quantity", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/items/:productId", async (req, res) => {
    try {
      if (!req.session.id) {
        return res.status(400).json({ error: "No active session" });
      }

      const cart = await storage.getCart(req.session.id);
      if (!cart) {
        return res.status(404).json({ error: "Cart not found" });
      }

      const deleted = await storage.removeCartItem(cart.id, req.params.productId);
      if (!deleted) {
        return res.status(404).json({ error: "Cart item not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      if (!req.session.id) {
        return res.status(400).json({ error: "No active session" });
      }

      const cart = await storage.getCart(req.session.id);
      if (!cart) {
        return res.status(404).json({ error: "Cart not found" });
      }

      await storage.clearCart(cart.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to clear cart" });
    }
  });

  app.put("/api/cart/price-type", async (req, res) => {
    try {
      const { priceType } = z.object({ 
        priceType: z.enum(["retail", "wholesale"]) 
      }).parse(req.body);

      if (!req.session.id) {
        return res.status(400).json({ error: "No active session" });
      }

      let cart = await storage.getCart(req.session.id);
      if (!cart) {
        cart = await storage.createCart(req.session.id, priceType);
      } else {
        // Update existing cart price type - we need to implement this in storage
        // For now, create a new cart with the new price type
        cart = await storage.createCart(req.session.id, priceType);
      }

      res.json(cart);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid price type", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update price type" });
    }
  });

  // Payment routes
  app.post("/api/payment/stripe", async (req, res) => {
    try {
      const { amount, currency, metadata } = req.body;
      
      // Validate request data
      if (!amount || typeof amount !== 'number') {
        return res.status(400).json({ error: "Amount is required and must be a number" });
      }
      
      const paymentIntent = await paymentService.createStripePaymentIntent(amount, currency, metadata);
      res.json(paymentIntent);
    } catch (error) {
      console.error('Error creating Stripe payment intent:', error);
      res.status(500).json({ error: "Failed to create payment intent" });
    }
  });

  app.post("/api/payment/mercadopago", async (req, res) => {
    try {
      const { items, payer, backUrls } = req.body;
      
      // Validate request data
      if (!items || !Array.isArray(items)) {
        return res.status(400).json({ error: "Items are required and must be an array" });
      }
      
      const preference = await paymentService.createMercadoPagoPreference(items, payer, backUrls);
      res.json(preference);
    } catch (error) {
      console.error('Error creating MercadoPago preference:', error);
      res.status(500).json({ error: "Failed to create payment preference" });
    }
  });

  // Webhook routes
  app.post("/api/webhook/stripe", async (req, res) => {
    try {
      const sig = req.headers['stripe-signature'] as string;
      const payload = req.body;
      
      await paymentService.handleStripeWebhook(payload, sig);
      res.status(200).send('Webhook received');
    } catch (error) {
      console.error('Error handling Stripe webhook:', error);
      res.status(400).send('Webhook error');
    }
  });

  app.post("/api/webhook/mercadopago", async (req, res) => {
    try {
      const payload = req.body;
      
      await paymentService.handleMercadoPagoWebhook(payload);
      res.status(200).send('Webhook received');
    } catch (error) {
      console.error('Error handling MercadoPago webhook:', error);
      res.status(400).send('Webhook error');
    }
  });

  // Config routes
  app.get("/api/config/stripe-public-key", (req, res) => {
    res.json({ publicKey: process.env.STRIPE_PUBLIC_KEY });
  });

  // API Keys management routes
  app.get("/api/admin/api-keys", (req, res) => {
    // Only return non-sensitive parts of the keys for security
    res.json({
      STRIPE_PUBLIC_KEY: process.env.STRIPE_PUBLIC_KEY || '',
      STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY ? 'sk_***' : '',
      MERCADOPAGO_PUBLIC_KEY: process.env.MERCADOPAGO_PUBLIC_KEY || '',
      MERCADOPAGO_ACCESS_TOKEN: process.env.MERCADOPAGO_ACCESS_TOKEN ? '***' : '',
    });
  });

  app.post("/api/admin/api-keys", (req, res) => {
    try {
      const { STRIPE_PUBLIC_KEY, STRIPE_SECRET_KEY, MERCADOPAGO_PUBLIC_KEY, MERCADOPAGO_ACCESS_TOKEN } = req.body;
      
      // Update each key if provided
      if (STRIPE_PUBLIC_KEY !== undefined) {
        updateEnvVariable('STRIPE_PUBLIC_KEY', STRIPE_PUBLIC_KEY);
      }
      
      if (STRIPE_SECRET_KEY !== undefined) {
        updateEnvVariable('STRIPE_SECRET_KEY', STRIPE_SECRET_KEY);
      }
      
      if (MERCADOPAGO_PUBLIC_KEY !== undefined) {
        updateEnvVariable('MERCADOPAGO_PUBLIC_KEY', MERCADOPAGO_PUBLIC_KEY);
      }
      
      if (MERCADOPAGO_ACCESS_TOKEN !== undefined) {
        updateEnvVariable('MERCADOPAGO_ACCESS_TOKEN', MERCADOPAGO_ACCESS_TOKEN);
      }
      
      res.json({ success: true, message: "API keys updated successfully" });
    } catch (error) {
      console.error('Error updating API keys:', error);
      res.status(500).json({ error: "Failed to update API keys" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}