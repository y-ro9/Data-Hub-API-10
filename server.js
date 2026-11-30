require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

const app = express();
connectDB();

app.use(express.json());

// Root route for health check
app.get('/', (req, res) => {
  res.json({ 
    status: "Success",
    message: "Data Hub API is live! Please visit /posts to see the data." 
  });
});

// Routes import karo (aage banayenge)
const postRoutes = require('./routes/posts');
app.use('/posts', postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
