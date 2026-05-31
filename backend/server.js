import app from './app.js';
import connectDB from './config/db.js';

// Local / traditional server entry point. (On Vercel the app is served as a
// serverless function via api/index.js instead.)
const PORT = process.env.PORT || 5000;

// Connect up front so the process fails fast if the database is unreachable.
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error(`Startup failed: ${err.message}`);
    process.exit(1);
  });
