const express = require('express');
require("dotenv").config();

const app = express();

const mongodb = require('./db/connect');

app.use(express.json());

app.use("/contacts", require("./routes/contacts"));

const nameRoute = require('./routes/nameRoute');
app.use('/', nameRoute);

const PORT = process.env.PORT || 3000;

mongodb.initDb((err) => {
    if (err) {
        console.error(err);
    } else {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
});