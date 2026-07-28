import { desc, eq } from "drizzle-orm";
import { db } from "./index.js";
import { products, comments, users } from "./schema.js";
import type {
  newUser,
  newComment,
  newProduct,
  Product,
  Comment,
  User,
} from "./schema.js";

// ==================== USER QUERIES ====================

export const createUser = async (data: newUser): Promise<User | undefined> => {
  const [user] = await db.insert(users).values(data).returning();
  return user;
};

export const getUserById = async (id: string): Promise<User | undefined> => {
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user;
};

export const updateUser = async (
  id: string,
  data: Partial<newUser>,
): Promise<User | undefined> => {
  const [user] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return user;
};

export const upsertUser = async (data: newUser): Promise<User | undefined> => {
  const [user] = await db
    .insert(users)
    .values(data)
    .onConflictDoUpdate({
      target: users.id,
      set: data,
    })
    .returning();
  return user;
};

// ==================== PRODUCT QUERIES ====================

export const createProduct = async (
  data: newProduct,
): Promise<Product | undefined> => {
  const [product] = await db.insert(products).values(data).returning();
  return product;
};

export const getAllProducts = async (): Promise<Product[]> => {
  const data = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt));
  return data;
};

export const getProductById = async (id: string) => {
  // Fetch product
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  if (!product) return undefined;

  // Fetch comments with user info
  const productComments = await db
    .select()
    .from(comments)
    .leftJoin(users, eq(comments.userId, users.id))
    .where(eq(comments.productId, id))
    .orderBy(desc(comments.createdAt));

  // Format the comments
  return {
    ...product,
    comments: productComments,
  };
};

export const getProductsByUserId = async (
  userId: string,
): Promise<Product[]> => {
  return db
    .select()
    .from(products)
    .where(eq(products.userId, userId))
    .orderBy(desc(products.createdAt));
};

export const updateProduct = async (
  id: string,
  data: Partial<newProduct>,
): Promise<Product | undefined> => {
  // Check if product exists (optional - you can skip this check)
  const existingProduct = await getProductById(id);
  if (!existingProduct) {
    throw new Error(`Product with id ${id} not found`);
  }

  const [product] = await db
    .update(products)
    .set(data)
    .where(eq(products.id, id))
    .returning();
  return product;
};

export const deleteProduct = async (
  id: string,
): Promise<Product | undefined> => {
  // Check if product exists (optional - you can skip this check)
  const existingProduct = await getProductById(id);
  if (!existingProduct) {
    throw new Error(`Product with id ${id} not found`);
  }

  const [product] = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning();
  return product;
};

// ==================== COMMENT QUERIES ====================

export const createComment = async (
  data: newComment,
): Promise<Comment | undefined> => {
  const [comment] = await db.insert(comments).values(data).returning();
  return comment;
};

export const getCommentById = async (
  id: string,
): Promise<Comment | undefined> => {
  const [comment] = await db
    .select()
    .from(comments)
    .where(eq(comments.id, id))
    .limit(1);
  return comment;
};

export const deleteComment = async (
  id: string,
): Promise<Comment | undefined> => {
  // Check if comment exists (optional - you can skip this check)
  const existingComment = await getCommentById(id);
  if (!existingComment) {
    throw new Error(`Comment with id ${id} not found`);
  }

  const [comment] = await db
    .delete(comments)
    .where(eq(comments.id, id))
    .returning();
  return comment;
};

// Optional: Add a helper to get comments by product
export const getCommentsByProductId = async (
  productId: string,
): Promise<Comment[]> => {
  return db
    .select()
    .from(comments)
    .where(eq(comments.productId, productId))
    .orderBy(desc(comments.createdAt));
};
