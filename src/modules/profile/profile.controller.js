
import { getUserProfile } from "./profile.service.js";

export const getProfile = async (req, res) => {

  try {
    const email = req.user.email;

    // console.log("Token User:", req.user);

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


import { updateUserProfile } from "./profile.service.js";

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, image } = req.body;

    // Email comes from JWT token
    const email = req.user.email;

    // Only allowed fields can be updated
    const updates = {};

    if (name !== undefined) updates.name = String(name).trim();
    if (phone !== undefined) updates.phone = String(phone).trim();
    if (address !== undefined) updates.address = String(address).trim();
    if (image !== undefined) updates.image = String(image).trim();

    updates.updatedAt = new Date();

    const result = await updateUserProfile(email, updates);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated",
    });

  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};
