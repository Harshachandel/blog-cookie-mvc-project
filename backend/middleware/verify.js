// const {  errorResponse } = require("../utils/response")

// exports.verifyUser = (req,res,next)=>{
//     const verify = req.session.user 
//         if(!verify)
//         {
//             return errorResponse(res, "Unauthorized Access, Please Login First");
//         }
//     next();
// }


exports.verifyUser = (req, res, next) => {
    if (!req.session || !req.session.user) {
        return res.json({
            success: false,
            message: "Unauthorized: Please login first"
        });
    }
    next();
};
