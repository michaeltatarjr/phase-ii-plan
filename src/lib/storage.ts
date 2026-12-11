import { RECIPES } from "../data/recipes";
import { FILTERS } from "./plan";
import type { RecipeFilter } from "./plan";
import { clampIndex, parseIsoDate } from "./schedule";

export const STORAGE_KEY = "phase-ii-plan:v1";

export type TabId = "plan" | "today" | "recipes" | "shop" | "prep" | "go" | "rules";
export type GoPane = "grab" | "chips";
export type PrepPane = "week" | "batch" | "reference";
export type CheckMap = Record<string, true>;

export type AppState = {
  tab: TabId;
  week: number;
  day: number;
  recipeId: number;
  recipeOpen: boolean;
  filter: RecipeFilter;
  goPane: GoPane;
  prepPane: PrepPane;
  startDate: string | null;
  checks: CheckMap;
};

export const TAB_IDS: TabId[] = ["plan", "today", "recipes", "shop", "prep", "go", "rules"];
const PREP_PANES: PrepPane[] = ["week", "batch", "reference"];
const GO_PANES: GoPane[] = ["grab", "chips"];
const CHECK_ID = /^[a-z0-9-]+$/i;
const MAX_CHECKS = 2000;

export const DEFAULT_STATE: AppState = {
  tab: "plan",
  week: 0,
  day: 0,
  recipeId: 1,
  recipeOpen: false,
  filter: "All",
  goPane: "grab",
  prepPane: "week",
  startDate: null,
  checks: {},
};

function freshDefaults(): AppState {
  return { ...DEFAULT_STATE, checks: {} };
}

function isTab(value: unknown): value is TabId {
  return typeof value === "string" && (TAB_IDS as string[]).includes(value);
}

function isGoPane(value: unknown): value is GoPane {
  return typeof value === "string" && (GO_PANES as string[]).includes(value);
}

function isPrepPane(value: unknown): value is PrepPane {
  return typeof value === "string" && (PREP_PANES as string[]).includes(value);
}

function isFilter(value: unknown): value is RecipeFilter {
  return typeof value === "string" && (FILTERS as readonly string[]).includes(value);
}

export function sanitizeRecipeId(value: unknown): number {
  return typeof value === "number" && Number.isInteger(value) && value in RECIPES ? value : DEFAULT_STATE.recipeId;
}

export function sanitizeStartDate(value: unknown): string | null {
  return typeof value === "string" && parseIsoDate(value) !== null ? value : null;
}

export function sanitizeChecks(value: unknown): CheckMap {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  const source = value as Record<string, unknown>;
  const next: CheckMap = {};
  let count = 0;
  for (const key of Object.keys(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }
    if (!CHECK_ID.test(key) || key.length > 120) {
      continue;
    }
    if (source[key] === true) {
      next[key] = true;
      count += 1;
      if (count >= MAX_CHECKS) break;
    }
  }
  return next;
}

export function sanitizeState(record: Record<string, unknown>): AppState {
  return {
    tab: isTab(record.tab) ? record.tab : DEFAULT_STATE.tab,
    week: clampIndex(record.week, 2),
    day: clampIndex(record.day, 6),
    recipeId: sanitizeRecipeId(record.recipeId),
    recipeOpen: record.recipeOpen === true,
    filter: isFilter(record.filter) ? record.filter : DEFAULT_STATE.filter,
    goPane: isGoPane(record.goPane) ? record.goPane : DEFAULT_STATE.goPane,
    prepPane: isPrepPane(record.prepPane) ? record.prepPane : DEFAULT_STATE.prepPane,
    startDate: sanitizeStartDate(record.startDate),
    checks: sanitizeChecks(record.checks),
  };
}

export function parseState(raw: string | null): AppState {
  if (!raw) {
    return freshDefaults();
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return freshDefaults();
    }
    return sanitizeState(parsed as Record<string, unknown>);
  } catch {
    return freshDefaults();
  }
}

export function loadState(): AppState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return freshDefaults();
  }
}

export function saveState(state: AppState): void {
  try {
    const clean = sanitizeState({ ...state });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Quota or private-mode failures should not crash the UI.
  }
}

export function toggleCheck(checks: CheckMap, id: string, checked: boolean): CheckMap {
  if (!CHECK_ID.test(id)) return checks;
  const next: CheckMap = { ...checks };
  if (checked) {
    next[id] = true;
  } else {
    delete next[id];
  }
  return next;
}
