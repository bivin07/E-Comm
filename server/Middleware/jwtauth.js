const jwt= require("jsonwebtoken")
const User = require("../Model/user")

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }


    const token = authHeader.split(" ")[1]; 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    const existingUser = await User.findById(decoded.id).select("-password");
    if (!existingUser) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = existingUser; 
    next(); 
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};







module.exports = {authMiddleware}




