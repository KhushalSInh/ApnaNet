require('dotenv').config();

const express = require('express');
const mongo = require('mongoose');
const cors = require('cors');

const { url } = require('node:inspector');
const Routers = require('./Routers/Route.js');


const {connectDB} = require('./dbcon.js');

const app = express();
const port = process.env.PORT;


app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json({ extended: false }));

connectDB(process.env.MONGO_URI);

app.use('/api',Routers);

app.listen(port, () => {
     console.log(`Server is running on port ${port}`);
});

