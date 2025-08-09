export interface Item {
  id: string
  title: string
  description: string
  category: string
  type: "lost" | "found"
  location: string
  date: string
  imageUrl: string | null
  contactInfo: string
  createdAt: string
  updatedAt: string
}

export interface ClaimRequest {
  id: string
  itemId: string
  contactInfo: string
  claimDetails: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
}
