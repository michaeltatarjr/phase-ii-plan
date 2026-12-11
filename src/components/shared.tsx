import type { ReactNode } from "react";
import { RECIPES } from "../data/recipes";
import type { RecipeFilter } from "../lib/plan";
import type { AppState, GoPane, PrepPane, TabId } from "../lib/storage";

export type Actions = {
  setTab: (tab: TabId) => void;
  setWeek: (week: number) => void;
  setDay: (day: number) => void;
  openRecipe: (id: number) => void;
  closeRecipe: () => void;
  setFilter: (filter: RecipeFilter) => void;
  setGoPane: (pane: GoPane) => void;
  setPrepPane: (pane: PrepPane) => void;
  setStartDate: (date: string | null) => void;
  jumpToToday: () => void;
  toggle: (id: string, checked: boolean) => void;
};

export type ViewProps = { state: AppState; actions: Actions };

export function RecipeLink({
  n,
  actions,
  label,
}: {
  n: number;
  actions: Pick<Actions, "openRecipe">;
  label?: string;
}) {
  return (
    <button type="button" className="link-btn" onClick={() => actions.openRecipe(n)}>
      {label ?? `#${n} ${RECIPES[n].name}`}
    </button>
  );
}

export function CheckRow({
  id,
  checked,
  onCheck,
  children,
}: {
  id: string;
  checked: boolean;
  onCheck: (id: string, checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className={checked ? "check-row done" : "check-row"}>
      <input type="checkbox" checked={checked} onChange={(e) => onCheck(id, e.target.checked)} />
      <span className="check-label">{children}</span>
    </label>
  );
}

export function WeekPicker({ week, onWeek }: { week: number; onWeek: (week: number) => void }) {
  return (
    <div className="chip-row" role="group" aria-label="Week">
      {[0, 1, 2].map((w) => (
        <button
          key={w}
          type="button"
          className={w === week ? "chip active" : "chip"}
          aria-pressed={w === week}
          onClick={() => onWeek(w)}
        >
          Week {w + 1}
        </button>
      ))}
    </div>
  );
}

export function Callout({ title, children, warn }: { title?: string; children: ReactNode; warn?: boolean }) {
  return (
    <div className={warn ? "callout warn" : "callout"}>
      {title ? <h2>{title}</h2> : null}
      <p>{children}</p>
    </div>
  );
}
