const express = require('express');

const app = express();

const courses = [
    { id: 1, name: 'Course1' },
    { id: 2, name: 'Course2' },
    { id: 3, name: 'Course3' }
];

app.get('/', (req, res) => {
    console.log(`${req.method} Request Recieved on ${req.url}`);
    res.send('Welcome to the Course qr Rating App!');
});

// 2. Get all courses
// GET     /courses

app.get('/api/v1/courses', (req, res) => {
    console.log(`${req.method} Request Recieved on ${req.url}`);
    console.log(req.query);
    res.send(courses);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
    });

//3. Get a course by id 
//GET /courses/{id}
// dry principle - don't repeat yourself
app.get('/api/v1/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');
    res.send(course);
});


//4. Create a course
//POST /courses
app.use(express.json()); //middleware to parse JSON bodies

app.post('/api/v1/courses', (req, res) => {
    console.log(`${req.method} Request Recieved on ${req.url}`);
    console.log(req.body);
    const course = {
        id: courses.length + 1,
        name: req.body.name
    };
    courses.push(course);
    res.status(201).send(course);
});

