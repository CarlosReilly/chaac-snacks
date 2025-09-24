import { type User, type InsertUser, type Product, type InsertProduct, type Order, type InsertOrder, type Cart, type InsertCart, type CartItem, type InsertCartItem, users, products, orders, carts, cartItems } from "@shared/schema";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, and } from "drizzle-orm";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables from .env file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Log environment variables for debugging
console.log('DATABASE_URL from storage:', process.env.DATABASE_URL);

// Storage interface for the e-commerce application
export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product methods
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Order methods
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  // Cart methods
  getCart(sessionId: string): Promise<Cart | undefined>;
  createCart(sessionId: string, priceType: string): Promise<Cart>;
  getCartItems(cartId: string): Promise<(CartItem & { product: Product })[]>;
  addCartItem(cartId: string, productId: string, quantity: number): Promise<CartItem>;
  updateCartItem(cartId: string, productId: string, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(cartId: string, productId: string): Promise<boolean>;
  clearCart(cartId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  private db;

  constructor() {
    console.log('DATABASE_URL from env:', process.env.DATABASE_URL);
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    const sql = neon(databaseUrl);
    this.db = drizzle(sql);
    
    // Initialize with sample products if needed
    this.initializeProducts();
  }

  private async initializeProducts() {
    try {
      // Always reinitialize products for development
      // In production, you would check if products already exist
      const existingProducts = await this.db.select().from(products).limit(1);
      
      // Clear existing products
      if (existingProducts.length > 0) {
        await this.db.delete(products);
      }

      const sampleProducts: InsertProduct[] = [
        {
          name: "Patitas de Pollo",
          description: "Deliciosas patas de pollo deshidratadas, perfectas para perros de todos los tamaños. Ricas en colágeno y proteína natural que ayuda a mantener las articulaciones saludables.",
          image: "/local-images/patas.png",
          retailPrice: "45.00",
          wholesalePrice: "35.00",
          category: "Pollo",
          inStock: 25
        },
        {
          name: "Molleja de Pollo",
          description: "Mollejas naturales deshidratadas, un snack irresistible lleno de sabor y nutrientes esenciales. Perfectas para el entrenamiento y como premio.",
          image: "/local-images/molleja.png",
          retailPrice: "38.00",
          wholesalePrice: "28.00",
          category: "Pollo",
          inStock: 15
        },
        {
          name: "Hígado de Pollo",
          description: "Hígado de pollo deshidratado, rico en vitaminas A, B y hierro. El favorito de perros y gatos por su sabor intenso y beneficios nutricionales.",
          image: "/local-images/higado.png",
          retailPrice: "42.00",
          wholesalePrice: "32.00",
          category: "Pollo",
          inStock: 20
        }
      ];

      for (const productData of sampleProducts) {
        await this.createProduct(productData);
      }
      
      console.log("Products initialized successfully");
    } catch (error) {
      console.error("Error initializing products:", error);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Product methods
  async getAllProducts(): Promise<Product[]> {
    return await this.db.select().from(products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await this.db.select().from(products).where(eq(products.id, id)).limit(1);
    return result[0];
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return await this.db.select().from(products).where(eq(products.category, category));
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const result = await this.db.insert(products).values(productData).returning();
    return result[0];
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await this.db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();
    return result[0];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await this.db.delete(products).where(eq(products.id, id)).returning();
    return result.length > 0;
  }

  // Order methods
  async getAllOrders(): Promise<Order[]> {
    return await this.db.select().from(orders);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await this.db.select().from(orders).where(eq(orders.id, id)).limit(1);
    return result[0];
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const result = await this.db.insert(orders).values(orderData).returning();
    return result[0];
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const result = await this.db
      .update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    return result[0];
  }

  // Cart methods
  async getCart(sessionId: string): Promise<Cart | undefined> {
    const result = await this.db.select().from(carts).where(eq(carts.sessionId, sessionId)).limit(1);
    return result[0];
  }

  async createCart(sessionId: string, priceType: string): Promise<Cart> {
    const result = await this.db.insert(carts).values({ sessionId, priceType }).returning();
    return result[0];
  }

  async getCartItems(cartId: string): Promise<(CartItem & { product: Product })[]> {
    const result = await this.db
      .select({
        id: cartItems.id,
        cartId: cartItems.cartId,
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        product: products
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.cartId, cartId));
    
    return result;
  }

  async addCartItem(cartId: string, productId: string, quantity: number): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = await this.db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.cartId, cartId), eq(cartItems.productId, productId)))
      .limit(1);

    if (existing.length > 0) {
      // Update existing item quantity
      const newQuantity = existing[0].quantity + quantity;
      const result = await this.db
        .update(cartItems)
        .set({ quantity: newQuantity })
        .where(eq(cartItems.id, existing[0].id))
        .returning();
      return result[0];
    } else {
      // Add new item
      const result = await this.db
        .insert(cartItems)
        .values({ cartId, productId, quantity })
        .returning();
      return result[0];
    }
  }

  async updateCartItem(cartId: string, productId: string, quantity: number): Promise<CartItem | undefined> {
    const result = await this.db
      .update(cartItems)
      .set({ quantity })
      .where(and(eq(cartItems.cartId, cartId), eq(cartItems.productId, productId)))
      .returning();
    return result[0];
  }

  async removeCartItem(cartId: string, productId: string): Promise<boolean> {
    const result = await this.db
      .delete(cartItems)
      .where(and(eq(cartItems.cartId, cartId), eq(cartItems.productId, productId)))
      .returning();
    return result.length > 0;
  }

  async clearCart(cartId: string): Promise<boolean> {
    const result = await this.db
      .delete(cartItems)
      .where(eq(cartItems.cartId, cartId))
      .returning();
    return true; // Return true even if no items to clear
  }
}

export const storage = new DatabaseStorage();
