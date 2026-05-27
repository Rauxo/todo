const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
      const token = req.cookies.token; 

  if (!token) {
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);

    req.user = user;

    next();
  } catch (error) {
    console.log(error);
    res.clearCookie("token");
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

module.exports = authenticateToken;
