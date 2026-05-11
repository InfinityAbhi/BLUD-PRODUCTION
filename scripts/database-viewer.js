import { execSync } from "child_process"

console.log("🔍 Opening Database Viewer (Prisma Studio)...\n")

console.log("📊 What you'll see in the database:")
console.log("👥 Users table - Your account information")
console.log("🗺️  Roadmaps table - Your saved roadmaps")
console.log("📋 RoadmapSteps table - Detailed step information\n")

console.log("🎯 You can:")
console.log("✅ View all your data")
console.log("✅ Edit records directly")
console.log("✅ See relationships between tables")
console.log("✅ Monitor data changes in real-time\n")

console.log("🌐 Opening Prisma Studio in your browser...")

try {
  execSync("npx prisma studio", { stdio: "inherit" })
} catch (error) {
  console.error("❌ Failed to open Prisma Studio:", error.message)
  process.exit(1)
}
