import { neon } from "@neondatabase/serverless"

// Initialize the Neon client with your connection string
const sql = neon(process.env.DATABASE_URL || "")

async function seedDatabase() {
  console.log("Seeding database with sample data...")

  // Insert sample users
  const users = await sql`
    INSERT INTO users (email, name)
    VALUES 
      ('john@example.com', 'John Doe'),
      ('jane@example.com', 'Jane Smith'),
      ('bob@example.com', 'Bob Johnson')
    RETURNING id, email
  `
  console.log(`Created ${users.length} sample users`)

  // Get user IDs for reference
  const userIds = users.map(user => user.id)

  // Insert sample lost and found items
  const items = await sql`
    INSERT INTO items (title, description, category, type, location, date, image_url, contact_info, user_id)
    VALUES 
      ('Gold Ring with Diamond', 'A gold ring with a small diamond. Found near the central park fountain.', 'jewelry', 'found', 'Central Park, New York', '2023-07-15', NULL, 'finder@example.com', ${userIds[0]}),
      ('Black Wallet', 'Lost my black leather wallet with ID and credit cards. Last seen at the coffee shop on Main Street.', 'accessories', 'lost', 'Downtown Coffee Shop, Main Street', '2023-07-10', NULL, '555-123-4567', ${userIds[1]}),
      ('iPhone 13 Pro', 'Found an iPhone 13 Pro with a blue case at the bus stop on 5th Avenue.', 'electronics', 'found', 'Bus Stop on 5th Avenue', '2023-07-14', NULL, 'finder2@example.com', ${userIds[2]}),
      ('House Keys with Red Keychain', 'Lost my house keys with a distinctive red keychain. Has 3 keys and a small metal charm.', 'other', 'lost', 'Memorial Park Walking Trail', '2023-07-13', NULL, '555-987-6543', ${userIds[0]}),
      ('Brown Leather Backpack', 'Found a brown leather backpack with some books and a water bottle inside. Left at the library.', 'accessories', 'found', 'Public Library, West Wing', '2023-07-12', NULL, 'librarian@example.com', ${userIds[1]}),
      ('Prescription Glasses', 'Lost my prescription glasses with black frames. I really need these to see!', 'accessories', 'lost', 'City Mall Food Court', '2023-07-09', NULL, '555-234-5678', ${userIds[2]})
    RETURNING id, title
  `
  console.log(`Created ${items.length} sample items`)

  // Insert sample claims
  const claims = await sql`
    INSERT INTO claims (item_id, contact_info, claim_details, status)
    VALUES 
      (${items[0].id}, 'claimer1@example.com', 'I lost this ring last week. It has my initials JD engraved inside.', 'pending'),
      (${items[2].id}, '555-333-4444', 'This is my phone. The lock screen is a picture of a black dog. The passcode is 1234.', 'approved')
    RETURNING id
  `
  console.log(`Created ${claims.length} sample claims`)

  console.log("Database seeding complete")
}

// Execute the function
seedDatabase()
  .then(() => console.log("Sample data inserted successfully"))
  .catch((error) => console.error("Error seeding database:", error))
