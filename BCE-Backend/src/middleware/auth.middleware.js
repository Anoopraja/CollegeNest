import jwt from "jsonwebtoken";
import User from "../Models/user.model.js";

const requireUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    const { userId } = jwt.verify(token, process.env.SECRET_KEY);
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid authentication",
    });
  }
};

export default requireUser;