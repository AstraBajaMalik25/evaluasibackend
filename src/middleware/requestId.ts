import type { Request, NextFunction } from 'express';
import { randomUUID } from "crypto";

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}

export default function requestId(
  req: Request,
  next: NextFunction
) {
  req.requestId = randomUUID();
  next();
}