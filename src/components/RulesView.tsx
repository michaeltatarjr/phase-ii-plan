import { WEEKS } from "../data/plan";
import { limitRows } from "../lib/plan";
import { Callout, WeekPicker } from "./shared";
import type { ViewProps } from "./shared";

export function RulesView({ state, actions }: ViewProps) {
  const limits = limitRows(WEEKS[state.week]);

  return (
    <div className="stack">
      <section className="stack tight">
        <h2>Limited-food check</h2>
        <WeekPicker week={state.week} onWeek={actions.setWeek} />
        <p className="muted">
          Counts every serving that week, including leftovers and snacks. Oil is counted only where a recipe requires it
          (#18). Optional oil in other recipes is not counted.
        </p>
        <ul className="pair-list">
          {limits.map((row) => (
            <li key={row.flag}>
              <strong>{row.label}</strong>
              <span>{`${row.count} this week · limit ${row.rule} · ${row.ok ? "within limit" : "over limit"}`}</span>
            </li>
          ))}
        </ul>
      </section>

      <Callout title="Rules that shape the plan">
        Soups and chili are eaten as stand-alone meals, with no other drinks near them, because the handout limits fluids
        with meals to about 4 oz. Beans, lentils and chickpeas stay at 3 or fewer meals a week. Red meat is not
        scheduled, so any steaks (2 per month) are on top of this plan. There is no dairy anywhere in the plan. Lemon and lime
        juice are fine when they are pure juice with no additives, or squeezed fresh. The Indian, Italian, German and
        South American recipes (#37-56) are swap-in dinners, not part of the three weeks. Count their oil, fruit and
        limited-tier tags toward that week&apos;s limits.
      </Callout>
    </div>
  );
}
