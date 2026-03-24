import { createUser, findUserByEmail } from "../repositories/user.repository";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";

const SALT_ROUNDS = 10;
export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role_id: number,
) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error("User already exist.");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await createUser(name, email, hashedPassword, role_id);

  return user;
};

export const loginUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  //   generate token
  const payload = { userId: user.id, roleId: user.role_id };
  const secret = process.env.JWT_SECRET as string;
  const options: SignOptions = {
    expiresIn: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  };

  const token = jwt.sign(payload, secret, options);

  return { token };
};
