import { getServices } from "./services.service.js";

export const getServicesController = async (req, res) => {
  try {
    const result = await getServices(req.query);

    res.status(200).json(result);
  } catch (error) {
    console.error("Get services error:", error);

    res.status(500).json({
      message: "Failed to fetch services",
    });
  }
};