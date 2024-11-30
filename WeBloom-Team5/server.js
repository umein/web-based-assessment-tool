const express = require('express');
const path = require('path');
const adminRoutes = require('./admin/assets/routes/adminRoutes');  // Path to adminRoutes.js

const app = express();

// Middleware for static files
app.use('/admin/assets', express.static(path.join(__dirname, 'admin/assets')));

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, ''));

// Use admin routes under the '/admin' URL prefix
app.use('/admin', adminRoutes);

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
