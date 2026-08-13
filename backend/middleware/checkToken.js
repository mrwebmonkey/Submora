import jwt from "jsonwebtoken";

const checkToken = (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return res
      .status(401)
      .json({
        success: false,
        message: "Unauthorized access - No token provided",
      });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.role || !["student", "teacher"].includes(decoded.role)) {
      return res
        .status(401)
        .json({
          success: false,
          message: "Invalid session. Please sign in again.",
        });
    }

    req.userId = decoded.id; // Attach user ID
    req.role = decoded.role;

    next();
  } catch (error) {
    console.error("Token verification error:", error);
    return res
      .status(401)
      .json({
        success: false,
        message: "Unauthorized access - Invalid or expired token",
      });
  }
};

export default checkToken;
