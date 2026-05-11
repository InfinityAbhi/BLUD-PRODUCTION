import { execSync } from "child_process"

console.log("🚀 Starting Blud AI Career Roadmap Setup...\n")

// Step 1: Install dependencies
console.log("📦 Installing dependencies...")
try {
  execSync("npm install", { stdio: "inherit" })
  console.log("✅ Dependencies installed successfully!\n")
} catch (error) {
  console.error("❌ Failed to install dependencies:", error.message)
  process.exit(1)
}

// Step 2: Install additional packages
console.log("🗄️ Installing database packages...")
try {
  execSync("npm install prisma @prisma/client bcryptjs jsonwebtoken", { stdio: "inherit" })
  execSync("npm install -D @types/bcryptjs @types/jsonwebtoken tsx", { stdio: "inherit" })
  console.log("✅ Database packages installed!\n")
} catch (error) {
  console.error("❌ Failed to install database packages:", error.message)
  process.exit(1)
}

// Step 3: Generate Prisma client
console.log("🔧 Generating Prisma client...")
try {
  execSync("npx prisma generate", { stdio: "inherit" })
  console.log("✅ Prisma client generated!\n")
} catch (error) {
  console.error("❌ Failed to generate Prisma client:", error.message)
  process.exit(1)
}

// Step 4: Push database schema
console.log("📊 Creating database schema...")
try {
  execSync("npx prisma db push", { stdio: "inherit" })
  console.log("✅ Database schema created!\n")
} catch (error) {
  console.error("❌ Failed to create database schema:", error.message)
  process.exit(1)
}

// Step 5: Seed database
console.log("🌱 Seeding database with demo data...")
try {
  execSync("npm run db:seed", { stdio: "inherit" })
  console.log("✅ Database seeded with demo data!\n")
} catch (error) {
  console.error("❌ Failed to seed database:", error.message)
  process.exit(1)
}

console.log("🎉 SETUP COMPLETE! 🎉\n")
console.log("🚀 Your Blud AI Career Roadmap app is ready!")
console.log("\n📋 Next steps:")
console.log("1. Run: npm run dev")
console.log("2. Open: http://localhost:3000")
console.log("3. Login with: demo@bludai.com / password123")
console.log('\n🔍 Optional: Run "npm run db:studio" to view your database')
console.log("\n✨ Enjoy creating AI-powered career roadmaps!")
