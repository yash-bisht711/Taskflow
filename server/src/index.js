import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";
const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET) {
  console.error("Startup failed: JWT_SECRET is required.");
  process.exit(1);
}
try {
  await connectDB();
  app.listen(port, () =>
    console.log(`TaskFlow API running on http://localhost:${port}`),
  );
} catch (e) {
  console.error("Startup failed:", e.message);
  process.exit(1);
}
