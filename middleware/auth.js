import jwt from "jsonwebtoken";
export const protect = (req, res, next) => {
  try {
    console.log("Headers cookie:", req.headers.cookie);
    console.log("Parsed cookies:", req.cookies);
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, token missing",
      });
    }

    const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verifiedToken.id;

    next();
  } catch (error) {
    console.log("JWT ERROR:", error.message);
    return res.status(401).json({
      success: false,
      message: "Wrong Token",
    });
  }
};
