import express from 'express';
import connectDB from './config/db.js';
import taskRoutes from "./routes/taskRoutes.js"

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

connectDB();

app.use(taskRoutes);



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

