import express from 'express';//import express for creating the server
import cors from 'cors'; // Import CORS for handling cross-origin requests
import 'dotenv/config'; // Import dotenv to manage environment variables
import cookieParser from 'cookie-parser'; // Import cookie-parser for handling cookies
import connectDB from './config/mongodb.js'; // Import the connectDB function to connect to MongoDB
import authRouter from './routes/authRoutes.js'; // Import the authentication routes


const app = express(); // Create an instance of express
const port = process.env.PORT || 4000;


connectDB().catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
}); // Call the connectDB function to establish a connection to MongoDB

app.use(express.json()); // Middleware to parse JSON bodies
app.use(cookieParser()); // Middleware to parse cookies
app.use(cors({
  credentials: true
})); // Middleware to enable CORS with credentials

//API get point
app.get('/', (req, res) => {res.send('API is running perfectly. ')}); // Basic route to check if the server is running
app.use('/API/auth', authRouter); // Use the authentication routes defined in authRoutes.js
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);//template literal for port
});
