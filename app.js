const express = require('express');
const dotenv = require('dotenv');

const env = process.argv[2] || "development";

// Load environment variables
dotenv.config({ path: `.env.${env}` });

const app = express();

const PORT = process.env.PORT || 3000;
const APP = process.env.APP || "My App";

app.get('/', (req, res) => {
    res.send(`Hello from basic express app: ${APP}`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});







