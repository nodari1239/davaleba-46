require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

const app = express();
app.use(express.json());

connectDB();

app.use('/authors', require('./routes/authorRoutes'));
app.use('/books', require('./routes/bookRoutes'));

app.use('/authors', authorRoutes);
app.use('/books', bookRoutes);

app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));