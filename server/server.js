require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { initDb, saveDb } = require('./config/db');

const aiRoutes = require('./routes/aiRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const assistantRoutes = require('./routes/assistantRoutes');
const articleRoutes = require('./routes/articleRoutes');
const affiliateRoutes = require('./routes/affiliateRoutes');
const freelancingRoutes = require('./routes/freelancingRoutes');
const businessRoutes = require('./routes/businessRoutes');
const toolSubmissionRoutes = require('./routes/toolSubmissionRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const sponsoredRoutes = require('./routes/sponsoredRoutes');
const membershipRoutes = require('./routes/membershipRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'AI KI DUNIYA API is running', timestamp: new Date().toISOString() });
});

app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/affiliate', affiliateRoutes);
app.use('/api/freelancing', freelancingRoutes);
app.use('/api/business', businessRoutes);
app.use('/api/tool-submissions', toolSubmissionRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/sponsored', sponsoredRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use(notFound);
app.use(errorHandler);

// Periodically persist the SQL.js database
setInterval(saveDb, 30000);

const PORT = process.env.PORT || 5000;

// Initialize database then start server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 AI KI DUNIYA Server running on port ${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Health: http://localhost:${PORT}/api/health`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to initialize database:', err);
    process.exit(1);
  });

module.exports = app;