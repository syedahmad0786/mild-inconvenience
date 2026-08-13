import "./style.css";
import { animate, press } from "motion";
import type { Observation, TodayBulletin } from "../lib/bulletin";
import { bindTilt, grainCss, reducedMotion } from "./studio";

const endpoints = [
  { path: "/api/v1/today", label: "Hourly bundle" },
  { path: "/api/v1/chair-angle", label: "Chair angle" },
  { path: "/api/v1/pigeon-watch-probability", label: "Pigeon watch probability" },
  { path: "/api/v1/cosmic-inconvenience", label: "Cosmic inconvenience" },
  { path: "/api/v1/optimal-procrastination-window", label: "Procrastination window" },
] as const;

const jsonOut = document.querySelector("#json-out") as HTMLElement;
const statusEl = document.querySelector("#fetch-status") as HTMLElement;
const bulletinBody = document.querySelector("#bulletin-body") as HTMLElement;
const periodLabel = document.querySelector("#period-label") as HTMLElement;
const issuedEl = document.querySelector("#issued") as HTMLElement;
const curlBlock = document.querySelector("#curl-block") as HTMLElement;

function origin(): string {
  return window.location.origin;
}

function renderCurl(): void {
  const host = origin();
  curlBlock.textContent = endpoints
    .map(({ path }) => `curl -s ${host}${path}`)
    .join("\n");
}

function pretty(data: unknown): string {
  return JSON.stringify(data, null, 2);
}

function setActive(path: string): void {
  document.querySelectorAll<HTMLButtonElement>("[data-path]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.path === path);
  });
}

async function retrieve(path: string): Promise<unknown> {
  statusEl.textContent = `Retrieving ${path} …`;
  setActive(path);
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: unknown = await res.json();
  jsonOut.innerHTML = "";
  const code = document.createElement("code");
  code.textContent = pretty(data);
  jsonOut.append(code);
  statusEl.textContent = `${path} · ${res.status} · Cache-Control honored by the hour.`;
  return data;
}

function cell(text: string, className = ""): HTMLTableCellElement {
  const td = document.createElement("td");
  if (className) td.className = className;
  td.textContent = text;
  return td;
}

function appendRow(name: string, obs: Observation): void {
  const tr = document.createElement("tr");
  tr.append(
    cell(name),
    cell(String(obs.value)),
    cell(obs.unit),
    cell(obs.confidence.toFixed(2), "confidence")
  );
  bulletinBody.append(tr);
}

function paintBulletin(bundle: TodayBulletin): void {
  periodLabel.textContent = bundle.period;
  issuedEl.textContent = `Issued ${bundle.timestamp} (UTC hour; identical for all callers).`;
  bulletinBody.replaceChildren();
  appendRow("Chair angle", bundle.chairAngle);
  appendRow("Pigeon watch probability", bundle.pigeonWatchProbability);
  appendRow("Cosmic inconvenience", bundle.cosmicInconvenience);
  appendRow("Optimal procrastination window", bundle.optimalProcrastinationWindow);
}

function bindControls(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-path]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const path = btn.dataset.path;
      if (path) void retrieve(path).catch(fail);
    });
  });
}

function fail(err: unknown): void {
  const message = err instanceof Error ? err.message : "unknown fault";
  statusEl.textContent = `The station did not answer (${message}).`;
  jsonOut.textContent = "No observation.";
}

function mountGrain(opacity: number): void {
  const css = document.createElement("style");
  css.textContent = grainCss(opacity);
  document.head.append(css);
  const el = document.createElement("div");
  el.className = "studio-grain";
  el.setAttribute("aria-hidden", "true");
  document.body.append(el);
}

function mountStudio(): void {
  const sheet = document.querySelector<HTMLElement>(".sheet");
  bindTilt(sheet, 7, 20);
  mountGrain(0.17);
  if (reducedMotion()) return;
  if (sheet) {
    void animate(sheet, { opacity: [0, 1], transform: ["translateY(26px)", "translateY(0px)"] }, { duration: 0.8 });
  }
  press("button[data-path]", (el) => {
    animate(el, { scale: 0.97 }, { duration: 0.1 });
    return () => animate(el, { scale: 1 }, { duration: 0.2 });
  });
}

async function boot(): Promise<void> {
  mountStudio();
  renderCurl();
  bindControls();
  const data = await retrieve("/api/v1/today");
  paintBulletin(data as TodayBulletin);
}

void boot().catch(fail);
