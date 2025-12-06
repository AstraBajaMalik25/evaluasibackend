// src/utils/responses.ts
import { Response } from "express";

export const successResponse = (res: Response, message: string, data?: any) => {
  return res.json({ success: true, message, data });
};

export const errorResponse = (res: Response, message: string, status = 400) => {
  return res.status(status).json({ success: false, message });
};
