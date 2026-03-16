const express = require('express');
const app = express();
const CourseController = require('../Controllers/CourseController');
const router = express.Router();
const {courseValidation} = require('../middlewares/courseValidation');

//! get all courses
router.route('/')
            .get(
                CourseController.GetAllCourses
            )
            .post(
                //* validation rules
                courseValidation(),
                CourseController.CreateCourse
            );

router.route('/:id')
            .get(
                CourseController.GetCourseById
            )
            .put(
                //* validation rules
                courseValidation(),
                CourseController.UpdateCoursePut
            )
            .patch(
                CourseController.UpdateCoursePatch
            )
            .delete(
                CourseController.DeleteCourse
            );

module.exports = router;