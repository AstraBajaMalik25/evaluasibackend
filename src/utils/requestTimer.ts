import { Request, Response, NextFunction } from "express";

export default function requestTimer(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const start = Date.now();

  res.on("finish", () => {
    const time = Date.now() - start;
    console.log(
      `Request ${req.method} ${req.originalUrl} took ${time}ms`
    );
  });

  next();
}
    