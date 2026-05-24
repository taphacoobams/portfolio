const express = require('express');
const path = require('path');
const cors = require('cors');
const { contactFormSchema, sanitizeFields, sendConfirmationToUser, sendInternalEmail } = require('./emailService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    // Validate and sanitize input
    const sanitizedData = sanitizeFields(req.body);
    const validatedData = contactFormSchema.parse(sanitizedData);
    
    // Send emails
    await Promise.all([
      sendInternalEmail(validatedData),
      sendConfirmationToUser(validatedData.email, validatedData.name)
    ]);
    
    res.status(200).json({ 
      success: true, 
      message: 'Message sent successfully' 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(400).json({ 
      success: false, 
      message: error.message || 'Failed to send message' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve static files from public directory
app.use(express.static('public'));

// For any other requests, serve the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
