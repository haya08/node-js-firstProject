require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const courseRoutes = require('./routes/course.route');
const { MongoClient } = require('mongodb');
const mongoose = require('mongoose');
const { FAIL, ERROR } = require('./utilites/httpStatusTxt');
var cors = require('cors');

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('Connected to MongoDB with Mongoose');
})

app.use(cors());

app.use(express.json());
app.use('/api/courses', courseRoutes);

app.all('*haya', (req, res) => {
    res.status(404).json({
        status: FAIL,
        data: 'Route not found'
    })
});

app.use((err, req, res, next) => {
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message || 'Internal Server Error'
    })
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

async function connectToDatabase() {
    const url = process.env.MONGO_URL;
    //! create client
    const client = new MongoClient(url);

    //! connect to the server
    await client.connect();
    console.log('Connected to MongoDB');

    //! select the database
    const db = client.db('Courses');

    //! select the collection
    const collection = db.collection('course');

    //! select all documents
    const courses = await collection.find({}).toArray();
    console.log("Courses:", courses);
}

async function main(){
    connectToDatabase();
}

main().catch(console.error);