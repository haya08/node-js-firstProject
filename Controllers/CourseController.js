const {validationResult} = require('express-validator');
const Course = require('../models/courseModel');
const { SUCCESS, FAIL, ERROR } = require('../utilites/httpStatusTxt');
const asyncWrapper = require('../middlewares/asyncWrapper');
const appError = require('../utilites/appError');

const GetAllCourses = asyncWrapper(
    async (req, res)=>{
        const query = req.query;
        const limit = +query.limit || 10;
        const page = +query.page || 1;
        const skip = (page - 1) * limit;
        const courses = await Course.find({}, {__v: 0}).skip(skip).limit(limit);
        res.json({
            status: SUCCESS,
            courses: courses
        });
    }
);

const GetCourseById = asyncWrapper(
    async (req, res, next)=>{
        const course = await Course.findById(req.params.id);
        if(!course){
            const err = appError.create('Course not found', 404, FAIL);
            return next(err);
        }
        res.json({
            status: SUCCESS,
            course: course
        });
    }
);

const CreateCourse = asyncWrapper(
    async (req, res)=>{
        //? check if there are validation errors
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            const err = appError.create(errors.array().map(err => err.msg), 400, FAIL);
            return next(err);
        }

        const course = await Course.create(req.body);
        await course.save();
        
        res.status(201).json({
            status: SUCCESS,
            course: course
        });
    }
);

const UpdateCoursePut = asyncWrapper(
    async (req, res)=>{
        //? check if there are validation errors
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            const err = appError.create(errors.array().map(err => err.msg), 400, FAIL);
            return next(err);
        }

        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if(!course){
            const err = appError.create('Course not found', 404, FAIL);
            return next(err);
        }
        if(req.body.name){
            course.name = req.body.name;
        }
        if(req.body.price){
            course.price = req.body.price;
        }
        await course.save();

        res.status(200).json({
            status: SUCCESS,
            course: course
        });
    }
);

const UpdateCoursePatch = asyncWrapper(
    async (req, res)=>{
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if(!course){
            const err = appError.create("Course not found", 404, FAIL);
            return next(err);
        }

        if(req.body.name){
            if(req.body.name.length < 3){
                const err = appError.create(['Name must be at least 3 characters long'], 400, FAIL);
                return next(err);
            }
            course.name = req.body.name;
        }
        if(req.body.price){
            if(req.body.price <= 0){
                const err = appError.create(['Price must be a positive number'], 400, FAIL);
                return next(err);
            }
            course.price = req.body.price;
        }
        await course.save();
        res.status(200).json({
            status: SUCCESS,
            course: course
        });
    }
);

const DeleteCourse = asyncWrapper(
    async (req, res)=>{
        await Course.findByIdAndDelete(req.params.id);

        res.status(200).json({
            status: SUCCESS,
            data: 'Course deleted successfully'
        });
    }
);

module.exports = {
    GetAllCourses,
    GetCourseById,
    CreateCourse,
    UpdateCoursePut,
    UpdateCoursePatch,
    DeleteCourse
}