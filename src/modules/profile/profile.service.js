
import { getDB } from "../../config/database.js";

export const getUserProfile = async (email) => {
  const userCollection = getDB().collection("user");

  const user = await userCollection.findOne(
    { email },
    { projection: { password: 0 } }
  );

  return user;
};



export const updateUserProfile = async (email, updates) => {
  const userCollection = getDB().collection("user");

  const result = await userCollection.updateOne(
    { email },
    { $set: updates }
  );

  return result;
};

