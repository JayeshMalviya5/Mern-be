const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.Authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "Access denied. No token provided.",
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                status: "error",
                message: "Access denied. Invalid token format.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the decoded payload (e.g., userId) to the request object
        req.user = decoded;

        next();
    } catch (error) {
        console.error("Auth middleware error:", error);

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                status: "error",
                message: "Token has expired. Please login again.",
            });
        }

        return res.status(403).json({
            status: "error",
            message: "Invalid token.",
        });
    }
};

module.exports = authMiddleware;
