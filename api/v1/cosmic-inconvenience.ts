import { cosmicInconvenience } from "../_bulletin";
import { CORS_HEADERS, preflight } from "../_cors";

export async function OPTIONS(): Promise<Response> {
  return preflight();
}

export async function GET(): Promise<Response> {
  return Response.json(cosmicInconvenience(), { headers: CORS_HEADERS });
}
