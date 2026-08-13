import {
  chairAngle,
  cosmicInconvenience,
  optimalProcrastinationWindow,
  pigeonWatchProbability,
  todayBulletin,
} from "./bulletin";

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, max-age=60",
};

export function preflight(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

const routes: Record<string, () => unknown> = {
  "/api/v1/chair-angle": () => chairAngle(),
  "/api/v1/pigeon-watch-probability": () => pigeonWatchProbability(),
  "/api/v1/cosmic-inconvenience": () => cosmicInconvenience(),
  "/api/v1/optimal-procrastination-window": () => optimalProcrastinationWindow(),
  "/api/v1/today": () => todayBulletin(),
};

export function normalizePath(url: string): string {
  const path = url.split("?")[0] ?? "";
  return path.replace(/\/$/, "") || "/";
}

export function dispatch(
  url: string,
  method: string
): { status: number; headers: Record<string, string>; body: string } | null {
  const path = normalizePath(url);
  const builder = routes[path];
  if (!builder) return null;

  const verb = method.toUpperCase();
  if (verb === "OPTIONS") {
    return { status: 204, headers: CORS_HEADERS, body: "" };
  }
  if (verb !== "GET") return null;

  return {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(builder()),
  };
}
