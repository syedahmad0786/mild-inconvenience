import { pigeonWatchProbability } from "../_bulletin";
import { CORS_HEADERS, preflight } from "../_cors";

export async function OPTIONS(): Promise<Response> {
  return preflight();
}

export async function GET(): Promise<Response> {
  return Response.json(pigeonWatchProbability(), { headers: CORS_HEADERS });
}
