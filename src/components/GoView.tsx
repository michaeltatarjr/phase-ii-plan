import { RECIPES } from "../data/recipes";
import { CHIP_AVOID, CHIP_PICKUP, CRAVINGS } from "../data/chips";
import { GO_MEALS, VERIFIED } from "../data/go";
import { tagsFor } from "../lib/plan";
import { Callout, RecipeLink } from "./shared";
import type { ViewProps } from "./shared";

function GrabAndGo() {
  return (
    <div className="stack">
      <Callout title="How to use this list">
        Ten ready-to-eat meals you can pick up at Publix, built from whole foods on the handout. The products named were
        checked against their Publix listings. Recipes and labels change, so read the ingredient list at the shelf.
      </Callout>

      {GO_MEALS.map((m, i) => (
        <article key={m.name} className="recipe-card">
          <h3>{`${i + 1}. ${m.name}`}</h3>
          <ul className="plain">
            {m.items.map((it) => (
              <li key={it.item}>
                {it.item} <span className="muted">({it.where})</span>
              </li>
            ))}
          </ul>
          <p>{m.assemble}</p>
          {m.note ? <p className="muted">{m.note}</p> : null}
          {m.counts ? <p className="muted">{`Counts toward limits: ${m.counts}`}</p> : null}
        </article>
      ))}

      <section className="stack tight">
        <h2>Publix label check</h2>
        <p className="muted">
          Ingredient lists as shown on Publix product pages when this plan was built. The last two entries are the
          judgment call and the item to avoid.
        </p>
        <ul className="pair-list">
          {VERIFIED.map((v) => (
            <li key={v.product}>
              <strong>{v.product}</strong>
              <span>{v.ingredients}</span>
              <a href={v.link} target="_blank" rel="noreferrer noopener">
                Publix page
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ChipSwaps({ actions }: Pick<ViewProps, "actions">) {
  return (
    <div className="stack">
      <Callout title="The chip swap">
        The handout has no chips. Corn chips are a processed grain, and potato chips are fried and processed. What it
        does allow is crunchy vegetables, popcorn (2-3 times per week), sweet potatoes, olives, pickles, nuts and jerky
        (1-2 times per week). The swaps below are built around those.
      </Callout>

      <section className="stack tight">
        <h2>If you crave...</h2>
        <ul className="pair-list">
          {CRAVINGS.map((c) => (
            <li key={c.want}>
              <strong>{c.want}</strong>
              <span>
                Try first:{" "}
                {c.first.map((n, i) => (
                  <span key={n}>
                    {i > 0 ? ", " : ""}
                    <RecipeLink n={n} actions={actions} />
                  </span>
                ))}
              </span>
              <span>{`Also: ${c.also}`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stack tight">
        <h2>Pick up at Publix</h2>
        <ul className="pair-list">
          {CHIP_PICKUP.map((c) => (
            <li key={c.swap}>
              <strong>{c.swap}</strong>
              <span>{c.buy}</span>
              <span>{`Fits: ${c.fit}`}</span>
            </li>
          ))}
        </ul>
        <p className="muted">
          Ingredient lists are from the Publix product pages for SkinnyPop and GreenWise popcorn. The Jackson's chips
          listing did not show a full ingredient list, so confirm the label in the store.
        </p>
      </section>

      <section className="stack tight">
        <h2>Make it at home</h2>
        <ul className="pair-list">
          {[31, 32, 33, 34, 35, 36].map((n) => (
            <li key={n}>
              <strong>
                <RecipeLink n={n} actions={actions} />
              </strong>
              <span>{`${RECIPES[n].time} · ${tagsFor(n).join(", ")}`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stack tight">
        <h2>Skip these</h2>
        <ul className="pair-list">
          {CHIP_AVOID.map((a) => (
            <li key={a.item}>
              <strong>{a.item}</strong>
              <span>{a.why}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function GoView({ state, actions }: ViewProps) {
  return (
    <div className="stack">
      <div className="chip-row" role="group" aria-label="Section">
        <button
          type="button"
          aria-pressed={state.goPane === "grab"}
          className={state.goPane === "grab" ? "chip active" : "chip"}
          onClick={() => actions.setGoPane("grab")}
        >
          Grab and go
        </button>
        <button
          type="button"
          aria-pressed={state.goPane === "chips"}
          className={state.goPane === "chips" ? "chip active" : "chip"}
          onClick={() => actions.setGoPane("chips")}
        >
          Chip swaps
        </button>
      </div>
      {state.goPane === "grab" ? <GrabAndGo /> : <ChipSwaps actions={actions} />}
    </div>
  );
}
