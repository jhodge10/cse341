const express = require('express');
const app = express();

const nameRoute = require('./routes/nameRoute');

const PORT = process.env.PORT || 3000;

// Use the route
app.use('/', nameRoute);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});