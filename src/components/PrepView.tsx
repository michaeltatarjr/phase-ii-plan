import { BATCH_BASES, BATCH_ORDER, WEEK_PREP } from "../data/batch";
import { WEEKS } from "../data/plan";
import { EQUIPMENT, FOOD_SAFETY, MAKE_AHEAD, TACO_SEASONING } from "../data/prep";
import { cookTwice } from "../lib/plan";
import type { PrepPane } from "../lib/storage";
import { Callout, CheckRow, RecipeLink, WeekPicker } from "./shared";
import type { Actions, ViewProps } from "./shared";

const PANES: { id: PrepPane; label: string }[] = [
  { id: "week", label: "Weekly prep" },
  { id: "batch", label: "Batch cook" },
  { id: "reference", label: "Reference" },
];

export function prepStepId(week: number, session: string, step: string): string {
  return `p-w${week + 1}-${session}-${step}`;
}

function RecipeLinks({ ids, actions }: { ids: number[]; actions: Pick<Actions, "openRecipe"> }) {
  return (
    <>
      {ids.map((n, i) => (
        <span key={n}>
          {i > 0 ? ", " : ""}
          <RecipeLink n={n} actions={actions} label={`#${n}`} />
        </span>
      ))}
    </>
  );
}

function WeekPane({ state, actions }: ViewProps) {
  const sessions = WEEK_PREP[state.week];
  const twice = cookTwice(WEEKS[state.week]);
  const sunday = sessions.find((s) => s.id === "sun");
  const sundayMins = sunday ? sunday.steps.reduce((n, s) => n + s.mins, 0) : 0;
  const allSteps = sessions.flatMap((s) => s.steps.map((st) => prepStepId(state.week, s.id, st.id)));
  const done = allSteps.filter((id) => state.checks[id]).length;

  return (
    <div className="stack">
      <section className="stack tight">
        <div className="section-head">
          <h2>{`Week ${state.week + 1} prep`}</h2>
          <span className="muted">{`${done}/${allSteps.length} done`}</span>
        </div>
        <WeekPicker week={state.week} onWeek={actions.setWeek} />
      </section>

      <Callout title="How the week works">
        {`One long session on Sunday (about ${sundayMins} minutes of steps, much of it passive oven and stove time), then short top-ups through the week. Dinner is cooked fresh most nights, and planned leftovers cover the next lunch.`}
      </Callout>

      {sessions.map((s) => (
        <section key={s.id} className="recipe-card">
          <h3>{s.title}</h3>
          <p className="muted">{s.when}</p>
          {s.steps.map((st) => {
            const id = prepStepId(state.week, s.id, st.id);
            return (
              <CheckRow key={id} id={id} checked={!!state.checks[id]} onCheck={actions.toggle}>
                {st.text} <span className="muted">{`${st.mins} min. Feeds: ${st.feeds}.`}</span>
                {st.recipes ? (
                  <>
                    {" "}
                    <RecipeLinks ids={st.recipes} actions={actions} />
                  </>
                ) : null}
              </CheckRow>
            );
          })}
        </section>
      ))}

      <section className="stack tight">
        <h2>Cook once, eat twice</h2>
        <p className="muted">Double-batch these so a lunch is already made.</p>
        <ul className="pair-list">
          {twice.map((t, i) => (
            <li key={i}>
              <strong>
                <RecipeLink n={t.recipe} actions={actions} />
              </strong>
              <span>{`Cook: ${t.cooked}. Eat the leftovers: ${t.eaten}.`}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function BatchPane({ actions }: Pick<ViewProps, "actions">) {
  return (
    <div className="stack">
      <Callout title="Batch cooking in one idea">
        Cook a few plain bases once, then turn them into different meals during the week. Season each portion when you
        reheat it. Everything is cooled and refrigerated within 2 hours.
      </Callout>

      <section className="stack tight">
        <h2>The 90-minute order</h2>
        <ul className="pair-list">
          {BATCH_ORDER.map((o) => (
            <li key={o.at}>
              <strong>{o.at}</strong>
              <span>{o.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stack tight">
        <h2>Batch bases</h2>
        {BATCH_BASES.map((b) => (
          <article key={b.id} className="recipe-card">
            <h3>{b.name}</h3>
            <p className="muted">{`Makes ${b.makes} · ${b.time}`}</p>
            <ol className="steps">
              {b.how.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ol>
            <ul className="plain">
              <li>
                <strong>Keeps:</strong> {b.store}
              </li>
              <li>
                <strong>Freezer:</strong> {b.freeze}
              </li>
              <li>
                <strong>Reheat:</strong> {b.reheat}
              </li>
              <li>
                <strong>Feeds:</strong> <RecipeLinks ids={b.feeds} actions={actions} />
              </li>
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}

function ReferencePane() {
  return (
    <div className="stack">
      <section className="stack tight">
        <h2>Make-ahead guide</h2>
        <ul className="pair-list">
          {MAKE_AHEAD.map((m) => (
            <li key={m.item}>
              <strong>{m.item}</strong>
              <span>{`Used in ${m.usedIn} · keeps ${m.keeps}. ${m.how}.`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="recipe-card">
        <h3>Taco seasoning jar (makes about 1 cup)</h3>
        <ul className="plain">
          {TACO_SEASONING.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="muted">Shake in a jar. Use 1-2 tbsp per pound of meat or fish. Store sealed and dry.</p>
      </section>

      <section className="recipe-card">
        <h3>Equipment</h3>
        <ul className="plain">
          {EQUIPMENT.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="recipe-card">
        <h3>Food safety</h3>
        <ul className="plain">
          {FOOD_SAFETY.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function PrepView(props: ViewProps) {
  const { state, actions } = props;
  return (
    <div className="stack">
      <div className="chip-row" role="group" aria-label="Section">
        {PANES.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={state.prepPane === p.id}
            className={state.prepPane === p.id ? "chip active" : "chip"}
            onClick={() => actions.setPrepPane(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      {state.prepPane === "week" ? <WeekPane {...props} /> : null}
      {state.prepPane === "batch" ? <BatchPane actions={actions} /> : null}
      {state.prepPane === "reference" ? <ReferencePane /> : null}
    </div>
  );
}
