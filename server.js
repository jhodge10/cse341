const express = require('express');
require("dotenv").config();

const app = express();

app.use("/contacts", require("./routes/contacts"));

const nameRoute = require('./routes/nameRoute');

const PORT = process.env.PORT || 3000;

// Use the route
app.use('/', nameRoute);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 