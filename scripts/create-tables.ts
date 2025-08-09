import { neon } from "@neondatabase/serverless"

// Initialize the Neon client with your connection string
const sql = neon(process.env.DATABASE_URL || "")

async function createTables() {
  console.log("Creating tables...")

  // Create users table
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `
  console.log("Users table created")

  // Create items table
  await sql`
    CREATE TABLE IF NOT EXISTS items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      type TEXT NOT NULL CHECK (type IN ('lost', 'found')),
      location TEXT NOT NULL,
      date DATE NOT NULL,
      image_url TEXT,
      contact_info TEXT NOT NULL,
      user_id UUID REFERENCES users(id),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'expired'))
    )
  `
  console.log("Items table created")

  // Create claims table
  await sql`
    CREATE TABLE IF NOT EXISTS claims (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      item_id UUID NOT NULL REFERENCES items(id),
      contact_info TEXT NOT NULL,
      claim_details TEXT NOT NULL,
      status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `
  console.log("Claims table created")

  // Create spatial index for location-based queries
  // Note: In a real app, you would store coordinates and use PostGIS
  console.log("All tables created successfully")
}

// Execute the function
createTables()
  .then(() => console.log("Database setup complete"))
  .catch((error) => console.error("Error setting up database:", error))
