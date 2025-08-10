import User from "../models/User.model.js";
import { tryCatch } from "../utils/errorHandler.js";

class UserService {
  static createUser = (userData) =>
    tryCatch(async () => {
      const { name, email, password, birthDate, role } = userData;
      const user = await User.create({
        name,
        email,
        password,
        birthDate,
        role: role || "user",
      });
      return user;
    });

  static getUserById = (id) =>
    tryCatch(async () => {
      const user = await User.findById(id);
      if (!user) {
        throw new Error("User not found");
      }
      return user;
    });

  static getUserByEmail = (email) =>
    tryCatch(async () => {
      const user = await User.findOne({ email });
      return user;
    });

  static getAllUsers = () =>
    tryCatch(async () => {
      const users = await User.find({}).select("-password");
      return users;
    });

  static updateUser = (id, updateData) =>
    tryCatch(async () => {
      const user = await User.findById(id);
      if (!user) {
        throw new Error("User not found");
      }

      const { name, email, password, birthDate, role } = updateData;

      if (name !== undefined) user.name = name;
      if (email !== undefined) user.email = email;
      if (password !== undefined) user.password = password;
      if (birthDate !== undefined) user.birthDate = birthDate;
      if (role !== undefined) user.role = role;

      await user.save();
      return user;
    });

  static deleteUser = (id) =>
    tryCatch(async () => {
      const user = await User.findByIdAndDelete(id);
      if (!user) {
        throw new Error("User not found");
      }
      return user;
    });
}

export default UserService;
