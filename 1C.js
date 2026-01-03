const express = require('express');
const app = express();
const PORT = 3000;

//   1. APPLICATION-LEVEL MIDDLEWARE

app.use((req, res, next) => {
    console.log('Middleware 1: Request received');
    console.log('URL:', req.url);
    console.log('Method:', req.method);
    next();   // Pass control to next middleware/route
});

//2. CUSTOM MIDDLEWARE

const checkTime = (req, res, next) => {
    const hour = new Date().getHours();

    if (hour < 15 || hour > 6) {
        res.send('Access allowed only between 6 AM and 10 PM');
    } else {
        next();
    }
};

//3. ROUTE USING MIDDLEWARE

app.get('/home', checkTime, (req, res) => {
    res.send('Welcome to Home Page');
});

//4. NORMAL ROUTE

app.get('/about', (req, res) => {
    res.send('This is About Page');
});

//   SERVER START
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
