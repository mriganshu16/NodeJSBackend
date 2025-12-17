const courses = require('../models/coursesModel');


const express = require('express');
const router = express.Router();

// 2. Get all courses
// GET     /courses

router.get('/', (req, res) => {
    res.send(courses);
});

//3. Get a course by id 
//GET /courses/{id}
// dry principle - don't repeat yourself
router.get('/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');
    res.send(course);
});

//4. Create a course
//POST /courses
router.post('/', (req, res) => {
    const course = {
        id: courses.length + 1,
        name: req.body.name
    };
    courses.push(course);
    res.status(201).send(course);
});

module.exports = router;