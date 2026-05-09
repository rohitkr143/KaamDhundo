const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected! ✅'))
  .catch((err) => console.log('MongoDB error:', err));

// Routes
const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

const jobRoutes = require('./src/routes/jobRoutes');
app.use('/api/jobs', jobRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'KaamDhundo API chal rahi hai! 🚀' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server chal raha hai port ${PORT} pe`);
});