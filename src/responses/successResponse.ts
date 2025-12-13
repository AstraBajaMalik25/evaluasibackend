import type { Response } from "express";

export default function successResponse(
  res: Response,
  message: string,
  data: any = null,
  code = 200
) {
  return res.status(code).json({
    success: true,
    message,
    data,
  });
}