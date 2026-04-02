const jwt = require("jsonwebtoken");

// function authMiddleware(req, res, next) {
//     const token = req.headers.token;
//     const decoded = jwt.verify(token, "secret123123");

//     if (decoded.userId) {
//         req.userId = parseInt(decoded.userId);
//         next()
//     } else {
//         res.status(403).json({
//             message: "Token invalid or not found"
//         })
//     }

// }

function authMiddleware(req, res, next) {
    try {
        const token = req.headers.authorization;

        const decoded = jwt.verify(token, "SUPER_SECRET_KEY");

        req.userId = decoded.userId;
        next();
    } catch (err) {
        res.status(403).json({
            message: "Invalid token"
        });
    }
}

module.exports = {
    authMiddleware: authMiddleware
}