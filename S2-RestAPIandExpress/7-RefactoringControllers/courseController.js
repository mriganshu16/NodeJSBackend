const courses = require('../models/coursesModel');

const getAllCourses = (req, res) => {
    res.send(courses);
};

const getCourseById = (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).send('Course not found');
    res.send(course);
};

const createCourse = (req, res) => {
    const course = {
        id: courses.length + 1,
        name: req.body.name
    };
    courses.push(course);
    res.status(201).send(course);
};

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse
};