import { SHOPPING } from "../data/shopping";
import { slug } from "../lib/plan";
import { CheckRow, WeekPicker } from "./shared";
import type { ViewProps } from "./shared";

export function shopId(week: number, group: string, item: string): string {
  return `s-w${week + 1}-${slug(group)}-${slug(item)}`;
}

export function ShopView({ state, actions }: ViewProps) {
  const groups = SHOPPING[state.week];
  const total = groups.reduce((sum, g) => sum + g.items.length, 0);
  const checked = groups.reduce(
    (sum, g) => sum + g.items.filter((item) => state.checks[shopId(state.week, g.group, item)]).length,
    0,
  );

  return (
    <div className="stack">
      <section className="stack tight">
        <div className="section-head">
          <h2>Shopping list</h2>
          <span className="muted">{`${checked}/${total} checked`}</span>
        </div>
        <WeekPicker week={state.week} onWeek={actions.setWeek} />
        <p className="muted">
          Grouped in Publix walk-through order. Recipes serve 2-4, so scale quantities to your household. Recipe numbers
          show where each item is used.
        </p>
      </section>

      {groups.map((g) => (
        <section key={g.group} className="recipe-card">
          <h3>{g.group}</h3>
          {g.items.map((item) => {
            const id = shopId(state.week, g.group, item);
            return (
              <CheckRow key={id} id={id} checked={!!state.checks[id]} onCheck={actions.toggle}>
                {item}
              </CheckRow>
            );
          })}
        </section>
      ))}
    </div>
  );
}
