import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../repositories/user.repository";

const SALT_ROUNDS = 10;

export const registerUser = async (
  name: string,
  email: string,
  password: string,
) => {
  const user = await findUserByEmail(email);
  if (user) {
    throw new Error("User already exist");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const result = await createUser(name, email, hashedPassword, 2);

  return result;
};

export const loginUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  // confirm password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  // Generate token
  const payload = { userId: user.id, roleId: user.role_id };
  const secret = process.env.JWT_SECRET as string;
  const options = {
    expiresIn: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  };

  const token = jwt.sign(payload, secret, options);
  return { token };
};
