const express = require('express');
const cors = require('cors');

const transactionRoutes = require('./routes/transaction.routes');
const categoryRoutes = require('./routes/category.routes');
const forecastRoutes = require('./routes/forecast.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/forecast', forecastRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Finance App API is running' });
});

module.exports = app;
