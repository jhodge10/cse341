const express = require('express');
require("dotenv").config();

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();

const mongodb = require('./db/connect');

app.use(express.json());

app.use("/contacts", require("./routes/contacts"));

const nameRoute = require('./routes/nameRoute');
app.use('/', nameRoute);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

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