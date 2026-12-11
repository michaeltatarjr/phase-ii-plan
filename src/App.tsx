import { useEffect, useMemo, useRef, useState } from "react";
import { GoView } from "./components/GoView";
import { PlanView } from "./components/PlanView";
import { PrepView } from "./components/PrepView";
import { RecipesView } from "./components/RecipesView";
import { RulesView } from "./components/RulesView";
import { ShopView } from "./components/ShopView";
import { TodayView } from "./components/TodayView";
import type { Actions } from "./components/shared";
import { clampIndex, positionFor } from "./lib/schedule";
import { loadState, saveState, toggleCheck } from "./lib/storage";
import type { AppState, TabId } from "./lib/storage";

const TABS: { id: TabId; label: string }[] = [
  { id: "plan", label: "Plan" },
  { id: "today", label: "Today" },
  { id: "recipes", label: "Recipes" },
  { id: "shop", label: "Shop" },
  { id: "prep", label: "Prep" },
  { id: "go", label: "Go" },
  { id: "rules", label: "Rules" },
];

function withToday(state: AppState): AppState {
  const position = positionFor(state.startDate, new Date());
  if (position?.started) {
    return { ...state, week: position.week, day: position.day };
  }
  return state;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => withToday(loadState()));
  const activeTab = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    activeTab.current?.scrollIntoView?.({ block: "nearest", inline: "center" });
    window.scrollTo?.({ top: 0 });
  }, [state.tab]);

  const actions = useMemo<Actions>(
    () => ({
      setTab: (tab) => setState((prev) => ({ ...prev, tab })),
      setWeek: (week) => setState((prev) => ({ ...prev, week: clampIndex(week, 2) })),
      setDay: (day) => setState((prev) => ({ ...prev, day: clampIndex(day, 6) })),
      openRecipe: (id) => setState((prev) => ({ ...prev, tab: "recipes", recipeId: id, recipeOpen: true })),
      closeRecipe: () => setState((prev) => ({ ...prev, recipeOpen: false })),
      setFilter: (filter) => setState((prev) => ({ ...prev, filter })),
      setGoPane: (goPane) => setState((prev) => ({ ...prev, goPane })),
      setPrepPane: (prepPane) => setState((prev) => ({ ...prev, prepPane })),
      setStartDate: (startDate) => setState((prev) => withToday({ ...prev, startDate })),
      jumpToToday: () => setState((prev) => withToday(prev)),
      toggle: (id, checked) => setState((prev) => ({ ...prev, checks: toggleCheck(prev.checks, id, checked) })),
    }),
    [],
  );

  const props = { state, actions };

  return (
    <div className={state.tab === "plan" ? "app wide" : "app"}>
      <header className="top">
        <p className="brand">Phase II</p>
        <h1>Meal plan</h1>
        <p className="eyebrow">3 weeks · 36 recipes · no dairy</p>
      </header>

      <nav className="nav" aria-label="Primary">
        {TABS.map((item) => (
          <button
            key={item.id}
            ref={state.tab === item.id ? activeTab : undefined}
            type="button"
            className={state.tab === item.id ? "tab active" : "tab"}
            aria-current={state.tab === item.id ? "page" : undefined}
            onClick={() => actions.setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main>
        {state.tab === "plan" ? <PlanView {...props} /> : null}
        {state.tab === "today" ? <TodayView {...props} /> : null}
        {state.tab === "recipes" ? <RecipesView {...props} /> : null}
        {state.tab === "shop" ? <ShopView {...props} /> : null}
        {state.tab === "prep" ? <PrepView {...props} /> : null}
        {state.tab === "go" ? <GoView {...props} /> : null}
        {state.tab === "rules" ? <RulesView {...props} /> : null}
      </main>
    </div>
  );
}
