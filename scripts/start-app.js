import { execSync } from "child_process"

console.log("🚀 Starting Blud AI Career Roadmap App...\n")

console.log("🌐 Opening your app at http://localhost:3000")
console.log("📧 Demo Login: demo@bludai.com")
console.log("🔑 Demo Password: password123\n")

console.log("🎯 What you can do:")
console.log("✅ Create AI-powered career roadmaps")
console.log("✅ Save and manage multiple roadmaps")
console.log("✅ View detailed learning resources")
console.log("✅ Track your progress\n")

try {
  execSync("npm run dev", { stdio: "inherit" })
} catch (error) {
  console.error("❌ Failed to start the app:", error.message)
  process.exit(1)
}
