import { ZodError } from "zod";
import { AiError } from "./ai";
import { InputError } from "./letter-input";

export function apiError(code: string, status: number) {
  return Response.json({ error: code }, { status });
}

export function errorResponse(error: unknown) {
  if (error instanceof InputError) return apiError(error.code, 400);
  if (error instanceof ZodError || error instanceof SyntaxError) return apiError("invalid", 400);
  if (error instanceof AiError) return apiError(error.code, 502);
  throw error;
}

export function unauthorized() {
  return apiError("unauthorized", 401);
}

export function notFound() {
  return apiError("notFound", 404);
}
