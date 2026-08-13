function utcHourKey(now = new Date()) {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const h = String(now.getUTCHours()).padStart(2, "0");
  return `${y}-${m}-${d}T${h}Z`;
}

function utcHourIso(now = new Date()) {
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

function fnv1a(input) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function unitInterval(salt, now = new Date()) {
  return fnv1a(`${utcHourKey(now)}:${salt}`) / 0xffffffff;
}

function round(n, digits) {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

function observe(salt, value, unit, methodology, now = new Date()) {
  return {
    value,
    unit,
    timestamp: utcHourIso(now),
    methodology,
    confidence: round(0.41 + unitInterval(`${salt}:c`, now) * 0.52, 2),
    attribution: "Mild Inconvenience API",
  };
}

function chairAngle(now = new Date()) {
  return observe(
    "chair",
    round(0.4 + unitInterval("chair", now) * 37.8, 1),
    "degrees",
    "Derived from a spectral analysis of unoccupied rolling chairs in unspecified municipal libraries.",
    now
  );
}

function pigeonWatchProbability(now = new Date()) {
  return observe(
    "pigeon",
    round(0.031 + unitInterval("pigeon", now) * 0.938, 3),
    "probability",
    "A Bayesian update on the prior that all pigeons are watching, conditioned on whether you recently ate outdoors.",
    now
  );
}

function cosmicInconvenience(now = new Date()) {
  return observe(
    "cosmic",
    round(1 + unitInterval("cosmic", now) * 8.9, 1),
    "barnacle-murphy",
    "We difference the day's entropy against last Tuesday and call the residual inconvenience.",
    now
  );
}

function optimalProcrastinationWindow(now = new Date()) {
  const hour = String(now.getUTCHours()).padStart(2, "0");
  const start = Math.floor(unitInterval("proc-start", now) * 52);
  const duration = 8 + Math.floor(unitInterval("proc-dur", now) * 18);
  const endMin = Math.min(59, start + duration);
  const pad = (n) => String(n).padStart(2, "0");
  return observe(
    "proc",
    `${hour}:${pad(start)}–${hour}:${pad(endMin)}`,
    "UTC",
    "The window is the intersection of circadian trough and inbox dread.",
    now
  );
}

function todayBulletin(now = new Date()) {
  return {
    timestamp: utcHourIso(now),
    period: utcHourKey(now),
    attribution: "Mild Inconvenience API",
    chairAngle: chairAngle(now),
    pigeonWatchProbability: pigeonWatchProbability(now),
    cosmicInconvenience: cosmicInconvenience(now),
    optimalProcrastinationWindow: optimalProcrastinationWindow(now),
  };
}

const routes = {
  today: todayBulletin,
  "chair-angle": chairAngle,
  "pigeon-watch-probability": pigeonWatchProbability,
  "cosmic-inconvenience": cosmicInconvenience,
  "optimal-procrastination-window": optimalProcrastinationWindow,
};

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "public, max-age=60");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  const key = String(req.query.endpoint || "");
  const build = routes[key];
  if (!build) {
    res.status(404).json({ error: "unknown inconvenience", tried: key });
    return;
  }
  res.status(200).json(build());
}
