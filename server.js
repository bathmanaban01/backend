require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const uploadRoutes = require('./routes/uploadRoutes');


// Routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const blogRoutes = require('./routes/blogRoutes');
const videoRoutes = require('./routes/videoRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
connectDB();

// ----------------------------
// CORS SETUP
// ----------------------------
if (process.env.NODE_ENV === "development") {
  app.use(cors({ origin: "http://localhost:5173", credentials: true }));
} else {
  app.use(cors());
}

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Serve uploads folder (IMPORTANT)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ----------------------------
// API ROUTES
// ----------------------------
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/upload', uploadRoutes);


// ----------------------------
// FRONTEND MERGE (IMPORTANT)
// ----------------------------
if (process.env.NODE_ENV === "production") {
  const frontendPath = path.join(__dirname, "../new_project/dist");

  app.use(express.static(frontendPath));

  app.get("*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}

// Health Route
app.get('/health', (req, res) => res.send('API running OK'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack || err.message);
  res.status(500).json({ message: err.message || 'Server Error' });
});

// Server start
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
