const express = require('express');

const Routers = express.Router();
Routers.get('/', getAllStudents);

Routers.route('/:id')
     .get(getStudentById)
     .patch(updateStudentById)
     .delete(deleteStudentById);

Routers.post('/', inserStudent);

module.exports = Routers;