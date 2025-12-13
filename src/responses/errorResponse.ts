import type { Response } from "express";

export default function errorResponse(
  res: Response,
  message: string,
  code: number = 400
) {
  return res.status(code).json({
    success: false,
    message,
  });
}