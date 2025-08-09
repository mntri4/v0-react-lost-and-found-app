"use server"

import { revalidatePath } from "next/cache"
import { neon } from "@neondatabase/serverless"
import { z } from "zod"

// Initialize the Neon client
const sql = neon(process.env.DATABASE_URL || "")

// Schema for item creation
const itemSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.string(),
  type: z.enum(["lost", "found"]),
  location: z.string().min(3),
  date: z.date(),
  contactInfo: z.string().min(5),
  imageUrl: z.string().nullable(),
})

// Schema for item claims
const claimSchema = z.object({
  itemId: z.string(),
  contactInfo: z.string().min(5),
  claimDetails: z.string().min(10),
})

// Create a new item
export async function createItem(data: z.infer<typeof itemSchema>) {
  // Validate the data
  const validatedData = itemSchema.parse(data)
  
  // In a real app, this would insert into the database
  // For now, we'll just log the data
  console.log("Creating item:", validatedData)
  
  // Revalidate the home page to show the new item
  revalidatePath("/")
  
  return { success: true }
}

// Claim an item
export async function claimItem(data: z.infer<typeof claimSchema>) {
  // Validate the data
  const validatedData = claimSchema.parse(data)
  
  // In a real app, this would insert into the database
  // For now, we'll just log the data
  console.log("Claiming item:", validatedData)
  
  return { success: true }
}
