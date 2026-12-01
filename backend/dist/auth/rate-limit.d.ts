import type { RequestHandler } from "express";
export declare function createRateLimiter(limit: number, windowMs: number): RequestHandler;
