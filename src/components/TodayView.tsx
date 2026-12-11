import { SNACKS } from "../data/recipes";
import { WEEKS } from "../data/plan";
import { SLOTS, activitiesFor } from "../lib/plan";
import { positionFor, toIsoDate } from "../lib/schedule";
import { CheckRow, RecipeLink, WeekPicker } from "./shared";
import type { ViewProps } from "./shared";

const DAY_ABBR = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function TodayView({ state, actions }: ViewProps) {
  const week = WEEKS[state.week];
  const day = week[state.day];
  const acts = activitiesFor(day);
  const actId = (i: number) => `a-w${state.week + 1}-d${state.day}-${i}`;
  const doneCount = acts.filter((_, i) => state.checks[actId(i)]).length;

  const position = positionFor(state.startDate, new Date());
  const todayIso = toIsoDate(new Date());

  return (
    <div className="stack">
      <section className="stack tight">
        <div className="section-head">
          <h2>{`Week ${state.week + 1} · ${day.name}`}</h2>
          <span className="muted">{`${doneCount}/${acts.length} done`}</span>
        </div>
        <WeekPicker week={state.week} onWeek={actions.setWeek} />
        <div className="day-scroll" role="group" aria-label="Day">
          {DAY_ABBR.map((abbr, i) => (
            <button
              key={abbr}
              type="button"
              aria-pressed={i === state.day}
              className={i === state.day ? "day-dot active" : "day-dot"}
              onClick={() => actions.setDay(i)}
            >
              {abbr}
            </button>
          ))}
        </div>
      </section>

      <section className="callout">
        <h2>Start date</h2>
        {state.startDate === null ? (
          <>
            <p className="muted">
              Set the day you begin and the app opens on the right week and day. Starting mid-week is fine: it lines up
              with the same weekday in Week 1.
            </p>
            <div className="chip-row">
              <button type="button" className="chip" onClick={() => actions.setStartDate(todayIso)}>
                Start today
              </button>
              <label className="date-field">
                <span className="muted">Or pick a date</span>
                <input
                  type="date"
                  onChange={(e) => (e.target.value ? actions.setStartDate(e.target.value) : undefined)}
                />
              </label>
            </div>
          </>
        ) : (
          <>
            {position === null ? null : position.started ? (
              <p>{`Today is Week ${position.week + 1}, ${WEEKS[position.week][position.day].name} (round ${position.cycle}).`}</p>
            ) : (
              <p>{`The plan starts in ${position.daysUntil} day${position.daysUntil === 1 ? "" : "s"}.`}</p>
            )}
            <p className="muted">{`Start date: ${state.startDate}`}</p>
            <div className="chip-row">
              {position?.started ? (
                <button type="button" className="chip" onClick={actions.jumpToToday}>
                  Jump to today
                </button>
              ) : null}
              <button type="button" className="chip" onClick={() => actions.setStartDate(null)}>
                Clear start date
              </button>
            </div>
          </>
        )}
      </section>

      <section className="stack tight">
        <h2>Meals</h2>
        <ul className="meal-list">
          {SLOTS.map((slot) => (
            <li key={slot.key}>
              <strong>{slot.label}</strong>
              {day[slot.key].map((e, i) => (
                <div key={i} className="meal-entry">
                  <span>
                    {e.left ? "Leftover: " : ""}
                    {typeof e.id === "number" ? (
                      <RecipeLink n={e.id} actions={actions} />
                    ) : (
                      SNACKS[e.id].name
                    )}
                  </span>
                  {e.note ? <em className="note">{e.note}</em> : null}
                </div>
              ))}
            </li>
          ))}
        </ul>
      </section>

      <section className="stack tight">
        <h2>Today's activities</h2>
        {acts.map((a, i) => (
          <CheckRow key={actId(i)} id={actId(i)} checked={!!state.checks[actId(i)]} onCheck={actions.toggle}>
            <span className="when">{a.when}</span>{" "}
            {a.recipe ? (
              <>
                {a.text} <RecipeLink n={a.recipe} actions={actions} />
              </>
            ) : (
              a.text
            )}
          </CheckRow>
        ))}
      </section>
    </div>
  );
}
