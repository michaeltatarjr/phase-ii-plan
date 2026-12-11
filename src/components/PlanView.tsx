import { SNACKS } from "../data/recipes";
import { WEEKS } from "../data/plan";
import type { Meal } from "../data/plan";
import { SLOTS, activitiesFor, weekStats } from "../lib/plan";
import { positionFor } from "../lib/schedule";
import { RecipeLink, WeekPicker } from "./shared";
import type { Actions, ViewProps } from "./shared";

function MealCell({ meal, actions }: { meal: Meal; actions: Pick<Actions, "openRecipe"> }) {
  return (
    <>
      {meal.map((e, i) => (
        <div key={i} className="cell-entry">
          {e.left ? <span className="cell-left">Leftover </span> : null}
          {typeof e.id === "number" ? <RecipeLink n={e.id} actions={actions} /> : <span>{SNACKS[e.id].name}</span>}
        </div>
      ))}
    </>
  );
}

export function PlanView({ state, actions }: ViewProps) {
  const week = WEEKS[state.week];
  const stats = weekStats(week);
  const position = positionFor(state.startDate, new Date());
  const todayDay = position?.started && position.week === state.week ? position.day : null;
  const actId = (di: number, i: number) => `a-w${state.week + 1}-d${di}-${i}`;

  const weekActs = week.map((d, di) => activitiesFor(d).map((a, i) => ({ a, id: actId(di, i), di, day: d.name })));
  const total = weekActs.reduce((n, d) => n + d.length, 0);
  const done = weekActs.reduce((n, d) => n + d.filter((x) => state.checks[x.id]).length, 0);

  return (
    <div className="stack">
      <section className="stack tight">
        <h2>Week at a glance</h2>
        <WeekPicker week={state.week} onWeek={actions.setWeek} />
        <p className="muted">Tap a recipe to open it. Tap a day name to see that day's checklist.</p>
        <div className="grid-wrap" tabIndex={0} role="region" aria-label={`Week ${state.week + 1} meal grid`}>
          <table className="plan-grid">
            <thead>
              <tr>
                <th scope="col">Day</th>
                {SLOTS.map((s) => (
                  <th key={s.key} scope="col">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {week.map((d, di) => (
                <tr key={d.name} className={di === todayDay ? "today" : undefined}>
                  <th scope="row">
                    <button
                      type="button"
                      className="day-link"
                      onClick={() => {
                        actions.setDay(di);
                        actions.setTab("today");
                      }}
                    >
                      {d.name}
                    </button>
                    {di === todayDay ? <span className="today-badge">Today</span> : null}
                  </th>
                  {SLOTS.map((s) => (
                    <td key={s.key}>
                      <MealCell meal={d[s.key]} actions={actions} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="stat-grid">
          <div className="stat">
            <strong>{stats.cooked}</strong>
            <span>Meals cooked</span>
          </div>
          <div className="stat">
            <strong>{stats.leftovers}</strong>
            <span>Leftover meals</span>
          </div>
          <div className="stat">
            <strong>{stats.quick}</strong>
            <span>Quick dishes</span>
          </div>
          <div className="stat">
            <strong>{stats.mexican}</strong>
            <span>Mexican-style</span>
          </div>
        </div>
      </section>

      <section className="stack tight">
        <div className="section-head">
          <h2>{`Activity roster, Week ${state.week + 1}`}</h2>
          <span className="muted">{`${done}/${total} done`}</span>
        </div>
        <p className="muted">
          Every activity for the week: shopping, prep, cooking, reheating, snacks and daily egg chores. Checks are shared
          with the day checklist.
        </p>
        <div className="grid-wrap" tabIndex={0} role="region" aria-label={`Week ${state.week + 1} activity roster`}>
          <table className="plan-grid roster">
            <thead>
              <tr>
                <th scope="col">Done</th>
                <th scope="col">Day</th>
                <th scope="col">When</th>
                <th scope="col">Activity</th>
                <th scope="col">Type</th>
              </tr>
            </thead>
            <tbody>
              {weekActs.flat().map(({ a, id, day }) => (
                <tr key={id} className={state.checks[id] ? "row-done" : undefined}>
                  <td className="center">
                    <input
                      type="checkbox"
                      aria-label={`${day} ${a.when}: ${a.text}`}
                      checked={!!state.checks[id]}
                      onChange={(e) => actions.toggle(id, e.target.checked)}
                    />
                  </td>
                  <td>{day}</td>
                  <td>{a.when}</td>
                  <td>
                    {a.text}
                    {a.recipe ? (
                      <>
                        {" "}
                        <RecipeLink n={a.recipe} actions={actions} />
                      </>
                    ) : null}
                  </td>
                  <td>{a.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
