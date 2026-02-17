exports.successResponse = (res, message, data = null) => { // data null kiya beacause res is second parameter and woh null hai 
    return res.json({
        success: true,
        message,
        data
    });
};

// exports.successResponse = (res, message) => {
//     return res.json({
//         success: true,
//         message,
//     });
// };

exports.errorResponse = (res, error) => {
    return res.json({
        success: false,
        message: error.message || error
    });
};
