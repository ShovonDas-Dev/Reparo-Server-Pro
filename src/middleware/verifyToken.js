import "dotenv/config";
import { createRemoteJWKSet, jwtVerify } from "jose";

const AUTH_URL = process.env.AUTH_URL?.trim().replace(/\/+$/, "");

let JWKS;

const getJWKS = () => {
  if (!AUTH_URL) throw new Error("AUTH_URL is missing");

  JWKS ||= createRemoteJWKSet(
    new URL(`${AUTH_URL}/api/auth/jwks`)
  );

  return JWKS;
};

// Verify JWT Token
export const verifyToken = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please sign in first",
      });
    }

    const token = header.split(" ")[1];

    const { payload } = await jwtVerify(token, getJWKS());

    req.user = {
      id: payload.sub || payload.id,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch (error) {
    console.error("Token check failed:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// Check User Role
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user?.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to do this",
      });
    }

    next();
  };
};
