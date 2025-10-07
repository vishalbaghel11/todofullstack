import express from 'express';
import connectDB from './db/connect.js';

import cors from "cors";

const app = express();




console.log("in the app.js file")
// connect to DB

app.use(cors());

app.use(express.json());
connectDB();
import router from './routes/todoRoutes.js';
app.use('/api/todos', router);

app.get("/me", (req, res)=>{
    res.json({message: "aur bhai deepak"})
})

const PORT = process.env.PORT || 5000;
app.listen(5000, () => console.log("🚀 Server running on port 5000"));

// console.log(API_URL)
export default app;