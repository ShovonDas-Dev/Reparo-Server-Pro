
import { getUserProfile } from "./profile.service.js";

export const getProfile = async (req, res) => {
  try {
    const email = req.user.email;

    const user = await getUserProfile(email);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load profile",
    });
  }
};
