import { NextFunction, Response } from "express";
import { AuthRequest } from "../types/express";

export const authorize = (...allowedRoles: number[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!allowedRoles.includes(req.user.roleId)) {
      return res.status(401).json({ message: "Forbidden" });
    }

    next();
  };
};
