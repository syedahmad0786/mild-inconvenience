export const ATTRIBUTION = "Mild Inconvenience API" as const;

export interface Observation {
  value: number | string;
  unit: string;
  timestamp: string;
  methodology: string;
  confidence: number;
  attribution: typeof ATTRIBUTION;
}

export interface TodayBulletin {
  timestamp: string;
  period: string;
  attribution: typeof ATTRIBUTION;
  chairAngle: Observation;
  pigeonWatchProbability: Observation;
  cosmicInconvenience: Observation;
  optimalProcrastinationWindow: Observation;
}

export function utcHourKey(now = new Date()): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const h = String(now.getUTCHours()).padStart(2, "0");
  return `${y}-${m}-${d}T${h}Z`;
}

export function utcHourIso(now = new Date()): string {
  return new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      now.getUTCHours(),
      0,
      0,
      0
    )
  ).toISOString();
}

export function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function unitInterval(salt: string, now = new Date()): number {
  return fnv1a(`${utcHourKey(now)}:${salt}`) / 0xffffffff;
}

function round(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

function observe(
  salt: string,
  value: number | string,
  unit: string,
  methodology: string,
  now = new Date()
): Observation {
  return {
    value,
    unit,
    timestamp: utcHourIso(now),
    methodology,
    confidence: round(0.41 + unitInterval(`${salt}:c`, now) * 0.52, 2),
    attribution: ATTRIBUTION,
  };
}

export function chairAngle(now = new Date()): Observation {
  const degrees = round(0.4 + unitInterval("chair", now) * 37.8, 1);
  return observe(
    "chair",
    degrees,
    "degrees",
    "Derived from a spectral analysis of unoccupied rolling chairs in unspecified municipal libraries. The sample was not asked for consent because chairs cannot currently retain counsel.",
    now
  );
}

export function pigeonWatchProbability(now = new Date()): Observation {
  const p = round(0.031 + unitInterval("pigeon", now) * 0.938, 3);
  return observe(
    "pigeon",
    p,
    "probability",
    "A Bayesian update on the prior that all pigeons are watching, conditioned on whether you recently ate outdoors. The likelihood function is a crust.",
    now
  );
}

export function cosmicInconvenience(now = new Date()): Observation {
  const index = round(1 + unitInterval("cosmic", now) * 8.9, 1);
  return observe(
    "cosmic",
    index,
    "barnacle-murphy",
    "We difference the day's entropy against last Tuesday and call the residual inconvenience. Calibration used three paperclips and a bus that was two minutes early.",
    now
  );
}

export function optimalProcrastinationWindow(now = new Date()): Observation {
  const hour = String(now.getUTCHours()).padStart(2, "0");
  const start = Math.floor(unitInterval("proc-start", now) * 52);
  const duration = 8 + Math.floor(unitInterval("proc-dur", now) * 18);
  const endMin = Math.min(59, start + duration);
  const pad = (n: number) => String(n).padStart(2, "0");
  const window = `${hour}:${pad(start)}–${hour}:${pad(endMin)}`;
  return observe(
    "proc",
    window,
    "UTC",
    "The window is the intersection of circadian trough and inbox dread, estimated by a model that refuses to start. See the appendix, which we will write later.",
    now
  );
}

export function todayBulletin(now = new Date()): TodayBulletin {
  return {
    timestamp: utcHourIso(now),
    period: utcHourKey(now),
    attribution: ATTRIBUTION,
    chairAngle: chairAngle(now),
    pigeonWatchProbability: pigeonWatchProbability(now),
    cosmicInconvenience: cosmicInconvenience(now),
    optimalProcrastinationWindow: optimalProcrastinationWindow(now),
  };
}
