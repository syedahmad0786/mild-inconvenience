import { chairAngle } from "../../lib/bulletin";
import { CORS_HEADERS, preflight } from "../../lib/http";

export async function OPTIONS(): Promise<Response> {
  return preflight();
}

export async function GET(): Promise<Response> {
  return Response.json(chairAngle(), { headers: CORS_HEADERS });
}
