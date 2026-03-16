const appError = require('../utilites/appError');

const asyncWrapper = (fn) => {
    return async(req, res, next) => {
        fn(req, res, next).catch((err)=>{
            const error = appError.create(err.message, 400, "fail");
            next(error);
        })
    }
}

module.exports = asyncWrapper;