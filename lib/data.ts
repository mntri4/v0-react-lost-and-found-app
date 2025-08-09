import { neon } from "@neondatabase/serverless"
import { Item } from "./types"

// Initialize the Neon client
const sql = neon(process.env.DATABASE_URL || "")

// Get recent items with pagination
export async function getRecentItems(limit = 12, offset = 0): Promise<Item[]> {
  // In a real app, this would be a database query
  // For now, we'll return mock data
  return mockItems
}

// Get a single item by ID
export async function getItemById(id: string): Promise<Item | null> {
  // In a real app, this would be a database query
  // For now, we'll return a mock item
  const item = mockItems.find(item => item.id === id)
  return item || null
}

// Mock data for development
const mockItems: Item[] = [
  {
    id: "1",
    title: "Gold Ring with Diamond",
    description: "A gold ring with a small diamond. Found near the central park fountain.",
    category: "jewelry",
    type: "found",
    location: "Central Park, New York",
    date: "2023-07-15",
    imageUrl: "/gold-ring.png",
    contactInfo: "finder@example.com",
    createdAt: "2023-07-15T14:30:00Z",
    updatedAt: "2023-07-15T14:30:00Z"
  },
  {
    id: "2",
    title: "Black Wallet",
    description: "Lost my black leather wallet with ID and credit cards. Last seen at the coffee shop on Main Street.",
    category: "accessories",
    type: "lost",
    location: "Downtown Coffee Shop, Main Street",
    date: "2023-07-10",
    imageUrl: "/black-leather-wallet.png",
    contactInfo: "555-123-4567",
    createdAt: "2023-07-11T09:15:00Z",
    updatedAt: "2023-07-11T09:15:00Z"
  },
  {
    id: "3",
    title: "iPhone 13 Pro",
    description: "Found an iPhone 13 Pro with a blue case at the bus stop on 5th Avenue.",
    category: "electronics",
    type: "found",
    location: "Bus Stop on 5th Avenue",
    date: "2023-07-14",
    imageUrl: "/iphone-13.png",
    contactInfo: "finder2@example.com",
    createdAt: "2023-07-14T17:45:00Z",
    updatedAt: "2023-07-14T17:45:00Z"
  },
  {
    id: "4",
    title: "House Keys with Red Keychain",
    description: "Lost my house keys with a distinctive red keychain. Has 3 keys and a small metal charm.",
    category: "other",
    type: "lost",
    location: "Memorial Park Walking Trail",
    date: "2023-07-13",
    imageUrl: "/house-keys.png",
    contactInfo: "555-987-6543",
    createdAt: "2023-07-13T16:20:00Z",
    updatedAt: "2023-07-13T16:20:00Z"
  },
  {
    id: "5",
    title: "Brown Leather Backpack",
    description: "Found a brown leather backpack with some books and a water bottle inside. Left at the library.",
    category: "accessories",
    type: "found",
    location: "Public Library, West Wing",
    date: "2023-07-12",
    imageUrl: "/brown-leather-backpack.png",
    contactInfo: "librarian@example.com",
    createdAt: "2023-07-12T18:10:00Z",
    updatedAt: "2023-07-12T18:10:00Z"
  },
  {
    id: "6",
    title: "Prescription Glasses",
    description: "Lost my prescription glasses with black frames. I really need these to see!",
    category: "accessories",
    type: "lost",
    location: "City Mall Food Court",
    date: "2023-07-09",
    imageUrl: "/prescription-glasses.png",
    contactInfo: "555-234-5678",
    createdAt: "2023-07-09T14:50:00Z",
    updatedAt: "2023-07-09T14:50:00Z"
  }
]
