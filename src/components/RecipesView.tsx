import { RECIPES } from "../data/recipes";
import { FILTERS, LAST_RECIPE, planUses, recipeIds, tagsFor } from "../lib/plan";
import { Callout } from "./shared";
import type { ViewProps } from "./shared";

export function RecipesView({ state, actions }: ViewProps) {
  if (!state.recipeOpen) {
    const ids = recipeIds(state.filter);
    return (
      <div className="stack">
        <section className="stack tight">
          <h2>{`Recipes (${ids.length})`}</h2>
          <div className="chip-row" role="group" aria-label="Filter">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === state.filter}
                className={f === state.filter ? "chip active" : "chip"}
                onClick={() => actions.setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </section>
        <ul className="recipe-list">
          {ids.map((n) => (
            <li key={n}>
              <button type="button" className="recipe-row" onClick={() => actions.openRecipe(n)}>
                <strong>{`#${n} ${RECIPES[n].name}`}</strong>
                <span>{`${RECIPES[n].time} · serves ${RECIPES[n].serves}${tagsFor(n).length ? ` · ${tagsFor(n).join(", ")}` : ""}`}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const n = state.recipeId;
  const rec = RECIPES[n];
  const uses = planUses(n);

  return (
    <div className="stack">
      <div className="section-head">
        <button type="button" className="chip" onClick={actions.closeRecipe}>
          All recipes
        </button>
        <div className="chip-row">
          <button type="button" className="chip" disabled={n <= 1} onClick={() => actions.openRecipe(n - 1)}>
            Prev
          </button>
          <button
            type="button"
            className="chip"
            disabled={n >= LAST_RECIPE}
            onClick={() => actions.openRecipe(n + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <section className="stack tight">
        <h2>{`#${n} ${rec.name}`}</h2>
        <p className="muted">{`Serves ${rec.serves} · ${rec.time}`}</p>
        {tagsFor(n).length > 0 ? (
          <div className="chip-row">
            {tagsFor(n).map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </section>

      <section className="recipe-block">
        <h3>Ingredients</h3>
        <ul>
          {rec.ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
      </section>

      <section className="recipe-block">
        <h3>How to cook it</h3>
        <ol>
          {rec.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>

      {rec.tip ? <Callout>{rec.tip}</Callout> : null}
      {rec.fluid ? (
        <Callout warn>Eat this as a stand-alone meal. The handout limits fluids with meals to about 4 oz.</Callout>
      ) : null}

      <section className="recipe-block">
        <h3>On the plan</h3>
        {uses.length === 0 ? (
          <p className="muted">This recipe is not scheduled in the three weeks.</p>
        ) : (
          <ul>
            {uses.map((u, i) => (
              <li key={i}>{`Week ${u.week} · ${u.day} · ${u.slot}${u.left ? " (leftover)" : ""}`}</li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
