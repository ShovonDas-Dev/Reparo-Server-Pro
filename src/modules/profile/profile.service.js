
import { getDB } from "../../config/database.js";

export const getUserProfile = async (email) => {
  const userCollection = getDB().collection("users");

  const user = await userCollection.findOne(
    { email },
    { projection: { password: 0 } }
  );

  return user;
};
