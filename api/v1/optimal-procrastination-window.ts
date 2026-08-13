import { optimalProcrastinationWindow } from "../../lib/bulletin";
import { CORS_HEADERS, preflight } from "../../lib/http";

export async function OPTIONS(): Promise<Response> {
  return preflight();
}

export async function GET(): Promise<Response> {
  return Response.json(optimalProcrastinationWindow(), { headers: CORS_HEADERS });
}
