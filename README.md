# The Most Useless API

Bulletin of Mild Inconvenience. A public HTTP service that returns beautifully formatted, completely pointless data — chair recline, pigeon suspicion, cosmic inconvenience, and the hour’s best window for not starting.

Live: will be filled after deploy. Repo: https://github.com/syedahmad0786/mild-inconvenience

If NOAA tracked whether a pigeon is watching you, the product would look like this: off-white paper, navy rules, serif type, footnotes.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the docs site and, in development, the same `/api/v1/*` routes. On Vercel the site is `dist` and the handlers in `/api` are serverless.

## Determinism

Every observation is hashed from the **UTC date + hour**. Two callers in the same hour receive the same JSON (including timestamp, which is the start of that hour). Confidence is hashed too. Nothing is sensed.

## Endpoints

All responses include:

| Field | Type | Notes |
|---|---|---|
| `value` | number or string | The measurement |
| `unit` | string | e.g. `degrees`, `probability`, `barnacle-murphy`, `UTC` |
| `timestamp` | string | ISO-8601, UTC hour start |
| `methodology` | string | One or two joking sentences |
| `confidence` | number | 0–1 |
| `attribution` | string | Always `Mild Inconvenience API` |

Headers: `Access-Control-Allow-Origin: *`, `Cache-Control: public, max-age=60`.

### OpenAPI-ish summary

```yaml
openapi: 3.0.3
info:
  title: Mild Inconvenience API
  version: "1.0.0"
  description: Beautifully pointless hourly observations.
servers:
  - url: https://mild-inconvenience.vercel.app
paths:
  /api/v1/chair-angle:
    get:
      summary: Recline of an unspecified chair
      responses:
        "200": { description: Observation (degrees) }
  /api/v1/pigeon-watch-probability:
    get:
      summary: Probability that a pigeon is watching you
      responses:
        "200": { description: Observation (probability 0–1) }
  /api/v1/cosmic-inconvenience:
    get:
      summary: Barnacle–Murphy inconvenience index
      responses:
        "200": { description: Observation (1.0–9.9) }
  /api/v1/optimal-procrastination-window:
    get:
      summary: UTC clock window in which delay is most defensible
      responses:
        "200": { description: Observation (HH:MM–HH:MM UTC) }
  /api/v1/today:
    get:
      summary: Bundle of all four series for the current UTC hour
      responses:
        "200": { description: Bulletin object }
```

### curl

```bash
curl -s https://mild-inconvenience.vercel.app/api/v1/today
curl -s https://mild-inconvenience.vercel.app/api/v1/chair-angle
curl -s https://mild-inconvenience.vercel.app/api/v1/pigeon-watch-probability
curl -s https://mild-inconvenience.vercel.app/api/v1/cosmic-inconvenience
curl -s https://mild-inconvenience.vercel.app/api/v1/optimal-procrastination-window
```

## License

MIT 2026 Ahmad Bukhari.
