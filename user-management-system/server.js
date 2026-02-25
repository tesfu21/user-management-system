const express = require('express');
const bodyParser = require('body-parser');
const cors = require("cors");
const db = require('./config/db');

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

require("dotenv").config();

const app = express();

// ✅ Enable CORS for frontend
app.use(cors({
  origin: "http://localhost:5173", //  React frontend URL
  credentials: true,
}));

// ✅ Parse JSON
app.use(bodyParser.json());

// ✅ Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.get('/', (req, res) => {
  res.send('User Management System is running');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// ✅ Test database connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the database');
  connection.release();
});
