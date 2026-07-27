import type { Request, Response } from "express";
import * as queries from "../db/queries.js";
import { getAuth } from "@clerk/express";
import type { Product } from "../db/schema.js";

// Get all products (public)
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await queries.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error getting products:", error);
    res.status(500).json({ error: "Failed to get products" });
  }
};

// Get products by current user (protected)
export const getMyProducts = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const products = await queries.getProductsByUserId(userId);
    res.status(200).json(products);
  } catch (error) {
    console.error("Error getting user products:", error);
    res.status(500).json({ error: "Failed to get user products" });
  }
};

// Get single product by ID (public)
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    const product = await queries.getProductById(id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Error getting product:", error);
    res.status(500).json({ error: "Failed to get product" });
  }
};

// Create product (protected)
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { title, description, imageUrl } = req.body;

    if (!title || !description || !imageUrl) {
      return res.status(400).json({
        error: "Title, description, and imageUrl are required",
      });
    }

    const product = await queries.createProduct({
      title: title.trim(),
      description: description.trim(),
      imageUrl: imageUrl.trim(),
      userId,
    });

    if (!product) {
      return res.status(500).json({ error: "Failed to create product" });
    }

    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
};

// Update product (protected - owner only)
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id } = req.params;
    const { title, description, imageUrl } = req.body;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    if (!title && !description && !imageUrl) {
      return res.status(400).json({
        error: "At least one field must be provided",
      });
    }

    // Check if product exists and belongs to user
    const existingProduct = await queries.getProductById(id);

    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (existingProduct.userId !== userId) {
      return res
        .status(403)
        .json({ error: "You can only update your own products" });
    }

    // Build update data
    const updateData: Partial<
      Pick<Product, "title" | "description" | "imageUrl">
    > = {};

    if (title !== undefined && typeof title === "string" && title.trim()) {
      updateData.title = title.trim();
    }
    if (
      description !== undefined &&
      typeof description === "string" &&
      description.trim()
    ) {
      updateData.description = description.trim();
    }
    if (
      imageUrl !== undefined &&
      typeof imageUrl === "string" &&
      imageUrl.trim()
    ) {
      updateData.imageUrl = imageUrl.trim();
    }

    // Update the product
    const updatedProduct = await queries.updateProduct(id, updateData);

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found after update" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
};

// Delete product (protected - owner only)
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    // Check if product exists and belongs to user
    const existingProduct = await queries.getProductById(id);

    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (existingProduct.userId !== userId) {
      return res
        .status(403)
        .json({ error: "You can only delete your own products" });
    }

    const deletedProduct = await queries.deleteProduct(id);

    if (!deletedProduct) {
      return res
        .status(404)
        .json({ error: "Product not found during deletion" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "Failed to delete product" });
  }
};
