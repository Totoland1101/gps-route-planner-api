const { forEach, get } = require('lodash');
const { BaseError } = require('sequelize')

module.exports.validateResult = {
    ok,
    query,
    error,
};

function ok(res, data) {
    const { statusCode = 200, isSuccess = true, message = "", result, total } = data;
    return res.status(statusCode).json({
        statusCode,
        isSuccess,
        message,
        result,
        total
    })
}

function query(result) {
    const {
        message,
    } = result;

    return {
        message
    };
}

function error(res, e, statusCode = 500) {
    const err = Error();
    if (e instanceof BaseError) {
        err.message = e.message
        forEach(e.errors, o => {
            err.message += " ," + get(o, 'message')
        })
    } else if (e instanceof Error) {
        err.message = e.message;
    } else {
        err.message = e;
    }

    return res.status(e?.code ?? statusCode).json({
        statusCode: e?.code ?? statusCode,
        isSuccess: false,
        ...err,
    })
}

