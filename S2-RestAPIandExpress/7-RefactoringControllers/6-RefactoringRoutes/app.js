const express = require('express');
const courses = require('./models/coursesModel');
const app = express();
app.use(express.json()); //middleware to parse JSON bodies
const loggerMiddleware = require('./middleware/loggerMiddleware');
app.use(loggerMiddleware);
const courseRoute = require('./routes/courseRoute');
app.use('/courses', courseRoute);






app.get('/', (req, res) => {
    res.send('Welcome to the Course qr Rating App!');
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
    });



