import { Request, Response } from "express";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../models/user.model";

export const register = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;
    if (!password) {
    res.status(400).json({
    message: "Password missing",
    body: req.body
  });
}
    const exists = await User.findOne({
      email
    });

    if (exists) {
      res.status(400).json({
        message: "User already exists"
      });

      return;
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json(user);

  } catch (error) {

  console.error("AUTH ERROR:", error);

  res.status(500).json({
    message: "Server Error",
    error: error instanceof Error ? error.message : error
  });
}
};


export const login = async (
  req: Request,
  res: Response
): Promise<void> => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      email
    });

    if (!user) {
      res.status(400).json({
        message: "Invalid credentials"
      });

      return;
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      res.status(400).json({
        message: "Invalid credentials"
      });

      return;
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "1d"
      }
    );

    res.json({
      token,
      user
    });

  } catch (error) {

  console.error("AUTH ERROR:", error);

  res.status(500).json({
    message: "Server Error",
    error: error instanceof Error ? error.message : error
  });
}
};