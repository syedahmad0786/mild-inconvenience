import { chairAngle } from "../_bulletin";
import { CORS_HEADERS, preflight } from "../_cors";

export async function OPTIONS(): Promise<Response> {
  return preflight();
}

export async function GET(): Promise<Response> {
  return Response.json(chairAngle(), { headers: CORS_HEADERS });
}
