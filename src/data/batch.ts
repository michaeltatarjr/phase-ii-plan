// Weekly prep sessions and batch-cook bases. Every recipe number refers to RECIPES and is checked by tests.

export type PrepStep = {
  id: string;
  text: string;
  /** Which meals this step feeds, in plain words. */
  feeds: string;
  mins: number;
  recipes?: number[];
};

export type PrepSession = {
  id: string;
  title: string;
  when: string;
  steps: PrepStep[];
};

/** Index 0-2 = Week 1-3. */
export const WEEK_PREP: PrepSession[][] = [
  // ---------------- Week 1 ----------------
  [
    {
      id: "sun",
      title: "Sunday batch session",
      when: "Sunday afternoon after the shop, about 90 minutes",
      steps: [
        { id: "oven", text: "Heat the oven to 425 F. Roast all 8 chicken thighs with the broccoli on two sheet pans.", feeds: "Sunday dinner and Monday lunch", mins: 5, recipes: [9] },
        { id: "eggs", text: "Hard-boil a dozen eggs from the hens. Cool in ice water and keep them unpeeled.", feeds: "Snacks, Friday and Saturday, salads", mins: 15 },
        { id: "jar", text: "Mix the taco seasoning jar (recipe on the Reference pane).", feeds: "Tuesday lunch, Monday dinner, Thursday dinner, Friday dinner", mins: 5, recipes: [8, 22, 23, 27] },
        { id: "chips", text: "Slice and bake the sweet potato chips on the second rack once the chicken comes out.", feeds: "Monday snack", mins: 10, recipes: [33] },
        { id: "dressing", text: "Shake a jar of cider vinaigrette.", feeds: "Today's salad and Monday's jicama salad", mins: 5, recipes: [5, 25] },
        { id: "wash", text: "Wash and spin-dry salad greens, spinach and romaine. Store with a paper towel.", feeds: "Salads, lettuce cups, scrambles", mins: 15 },
        { id: "cabbage", text: "Shred green and purple cabbage.", feeds: "Tuesday taco bowl, Thursday fish tacos", mins: 10, recipes: [8, 23] },
        { id: "chop", text: "Chop onions, bell peppers, celery and carrots into containers.", feeds: "Fajitas, hash, both soups, chili", mins: 15, recipes: [22, 2, 7, 17, 16] },
        { id: "patties", text: "Mix and shape the turkey and spinach patties. Refrigerate them raw, ready to cook Monday.", feeds: "Monday breakfast", mins: 10, recipes: [1] },
        { id: "chorizo", text: "Mix the turkey chorizo and refrigerate it raw.", feeds: "Tuesday breakfast", mins: 5, recipes: [21] },
        { id: "cauli", text: "Rice one head of cauliflower in the food processor.", feeds: "Thursday lunch (under the picadillo)", mins: 5, recipes: [24] },
        { id: "label", text: "Label and date every container with painter's tape.", feeds: "Everything above", mins: 5 },
      ],
    },
    {
      id: "tue",
      title: "Tuesday evening: soup for tomorrow",
      when: "After dinner, about 40 minutes",
      steps: [
        { id: "lentil", text: "Cook the lentil soup. Cool it fast in shallow containers.", feeds: "Wednesday lunch (eat it alone)", mins: 40, recipes: [17] },
      ],
    },
    {
      id: "wed",
      title: "Wednesday double batch",
      when: "At dinner, no extra time",
      steps: [
        { id: "pic", text: "Cook a double batch of picadillo. Pack half for Thursday.", feeds: "Wednesday dinner and Thursday lunch", mins: 10, recipes: [24] },
      ],
    },
    {
      id: "fri",
      title: "Friday afternoon: shred the soup chicken",
      when: "About 10 minutes",
      steps: [
        { id: "shred", text: "Pull the chicken from the soup and shred about 3 cups. Refrigerate it.", feeds: "Saturday lunch, tinga lettuce cups", mins: 10, recipes: [7, 29] },
      ],
    },
    {
      id: "sat",
      title: "Saturday wrap-up",
      when: "Evening",
      steps: [
        { id: "freeze", text: "Freeze half the chili in single-serve jars, with room at the top.", feeds: "Future lunches and dinners", mins: 10, recipes: [16] },
        { id: "list", text: "Write the Week 2 grocery list and clear out the refrigerator.", feeds: "Next Sunday's shop", mins: 15 },
      ],
    },
  ],

  // ---------------- Week 2 ----------------
  [
    {
      id: "sun",
      title: "Sunday batch session",
      when: "Sunday afternoon after the shop, about 90 minutes",
      steps: [
        { id: "sauce", text: "Make the bolognese with extra sauce. Cool the extra in a container.", feeds: "Sunday dinner and Monday lunch", mins: 30, recipes: [11] },
        { id: "eggs", text: "Hard-boil a dozen eggs. Cool in ice water and keep them unpeeled.", feeds: "Friday snack, tuna wraps, salads", mins: 15 },
        { id: "jar", text: "Check the taco seasoning jar. Mix more if it is low.", feeds: "Wednesday lunch, Tuesday dinner, Friday dinner, Saturday lunch", mins: 5, recipes: [8, 27, 23, 22] },
        { id: "dressing", text: "Shake a jar of cider vinaigrette.", feeds: "Tuesday salad, Thursday jicama salad", mins: 5, recipes: [5, 25] },
        { id: "wash", text: "Wash and spin-dry salad greens and romaine.", feeds: "Salads and lettuce cups", mins: 15 },
        { id: "cabbage", text: "Shred green and purple cabbage.", feeds: "Wednesday taco bowl, Friday fish tacos", mins: 10, recipes: [8, 23] },
        { id: "cauli", text: "Rice one head of cauliflower.", feeds: "Monday stir-fry", mins: 5, recipes: [12] },
        { id: "chop", text: "Chop onions, peppers, celery and zucchini into containers.", feeds: "Stir-fry, calabacitas, chicken skillet, fish sheet pan", mins: 15, recipes: [12, 28, 18, 14] },
        { id: "chorizo", text: "Mix the turkey chorizo and refrigerate it raw.", feeds: "Monday breakfast", mins: 5, recipes: [21] },
        { id: "patties", text: "Mix and shape the turkey and spinach patties. Refrigerate them raw.", feeds: "Tuesday breakfast", mins: 10, recipes: [1] },
        { id: "label", text: "Label and date every container with painter's tape.", feeds: "Everything above", mins: 5 },
      ],
    },
    {
      id: "tue",
      title: "Tuesday afternoon: kale chips",
      when: "About 25 minutes, same day as the snack",
      steps: [
        { id: "kale", text: "Bake the nacho kale chips. They soften fast, so bake them the day you eat them.", feeds: "Tuesday snack", mins: 25, recipes: [34] },
      ],
    },
    {
      id: "wed",
      title: "Wednesday and Thursday double batches",
      when: "At dinner, no extra time",
      steps: [
        { id: "fish", text: "Wednesday: cook a double batch of the sheet-pan fish.", feeds: "Wednesday dinner and Thursday lunch", mins: 10, recipes: [14] },
        { id: "skillet", text: "Thursday: cook a double batch of the chicken and chickpea skillet.", feeds: "Thursday dinner and Friday lunch", mins: 10, recipes: [18] },
      ],
    },
    {
      id: "sat",
      title: "Saturday wrap-up",
      when: "Evening",
      steps: [
        { id: "freeze", text: "Freeze the leftover pozole in single-serve jars.", feeds: "Future lunches and dinners", mins: 10, recipes: [30] },
        { id: "list", text: "Write the Week 3 grocery list and clear out the refrigerator.", feeds: "Next Sunday's shop", mins: 15 },
      ],
    },
  ],

  // ---------------- Week 3 ----------------
  [
    {
      id: "sun",
      title: "Sunday batch session",
      when: "Sunday afternoon after the shop, about 90 minutes",
      steps: [
        { id: "stuffed", text: "Stuff and bake 4 chicken breasts so there are leftovers for Monday.", feeds: "Sunday dinner and Monday lunch", mins: 40, recipes: [15] },
        { id: "soup", text: "Make the chicken and vegetable soup. Shred about 3 cups of the chicken and refrigerate it.", feeds: "Sunday lunch, and Tuesday's tinga", mins: 40, recipes: [7, 29] },
        { id: "eggs", text: "Hard-boil a dozen eggs. Cool in ice water and keep them unpeeled.", feeds: "Tuesday and Friday snacks, Friday tuna wraps", mins: 15 },
        { id: "jar", text: "Check the taco seasoning jar. Mix more if it is low.", feeds: "Thursday lunch, Monday dinner, Friday dinner", mins: 5, recipes: [8, 24, 22] },
        { id: "dressing", text: "Shake a jar of cider vinaigrette.", feeds: "Monday jicama salad, Saturday salad", mins: 5, recipes: [5, 25] },
        { id: "wash", text: "Wash and spin-dry salad greens and romaine.", feeds: "Salads and lettuce cups", mins: 15 },
        { id: "cabbage", text: "Shred green and purple cabbage.", feeds: "Thursday taco bowl and unstuffed cabbage skillet", mins: 10, recipes: [8, 13] },
        { id: "chop", text: "Chop onions, peppers, celery and carrots into containers.", feeds: "Soups, picadillo, fajitas, cabbage skillet", mins: 15, recipes: [17, 24, 22, 13] },
        { id: "patties", text: "Mix and shape the turkey and spinach patties. Refrigerate them raw.", feeds: "Monday breakfast", mins: 10, recipes: [1] },
        { id: "label", text: "Label and date every container with painter's tape.", feeds: "Everything above", mins: 5 },
      ],
    },
    {
      id: "tue",
      title: "Tuesday evening: soup for tomorrow",
      when: "After dinner, about 45 minutes",
      steps: [
        { id: "lentil", text: "Cook the lentil soup. Cool it fast in shallow containers.", feeds: "Wednesday lunch (eat it alone)", mins: 40, recipes: [17] },
        { id: "chorizo", text: "Mix the turkey chorizo fresh and refrigerate it raw. Raw turkey is best used within 1-2 days.", feeds: "Wednesday breakfast", mins: 5, recipes: [21] },
      ],
    },
    {
      id: "fri",
      title: "Friday afternoon: potato chips",
      when: "About 40 minutes, same day as the snack",
      steps: [
        { id: "chips", text: "Slice and bake the oven potato chips.", feeds: "Friday snack", mins: 40, recipes: [35] },
      ],
    },
    {
      id: "sat",
      title: "Saturday wrap-up",
      when: "Evening",
      steps: [
        { id: "freeze", text: "Freeze half the chili in single-serve jars, with room at the top.", feeds: "Future lunches and dinners", mins: 10, recipes: [16] },
        { id: "list", text: "Write the Week 1 grocery list. Sunday starts the plan again.", feeds: "Next Sunday's shop", mins: 15 },
      ],
    },
  ],
];

export type BatchBase = {
  id: string;
  name: string;
  makes: string;
  time: string;
  how: string[];
  store: string;
  freeze: string;
  reheat: string;
  /** Recipes in the plan that this base feeds. */
  feeds: number[];
};

export const BATCH_BASES: BatchBase[] = [
  {
    id: "chicken",
    name: "Sheet-pan chicken",
    makes: "8 thighs or 4 large breasts, about 4 cups cooked",
    time: "10 min hands-on, 35-45 min in the oven",
    how: [
      "Heat the oven to 425 F. Pat the chicken dry and rub with garlic, dried herbs, salt and pepper.",
      "Spread on a sheet pan lined with parchment. Roast thighs 35-40 minutes and breasts 22-28 minutes, until 165 F.",
      "Rest 5 minutes. Eat what you need hot, then shred or slice the rest while it is warm.",
    ],
    store: "3-4 days in the refrigerator in a sealed container.",
    freeze: "Up to 3 months. Freeze shredded chicken flat in a bag.",
    reheat: "Warm in a covered pan with a splash of water, or eat cold on salads.",
    feeds: [9, 15, 5, 29, 7, 12, 18],
  },
  {
    id: "turkey",
    name: "Plain browned ground turkey",
    makes: "2 lb, about 5 cups cooked",
    time: "20 min",
    how: [
      "Brown the turkey in a large nonstick skillet over medium-high heat, breaking it up, until no pink remains and it reaches 165 F.",
      "Leave it plain. Season each portion when you reheat it, so one batch can go taco, picadillo or bolognese.",
      "Cool in shallow containers within 2 hours.",
    ],
    store: "3-4 days in the refrigerator.",
    freeze: "Up to 3 months in flat bags.",
    reheat: "Warm in a dry pan with the seasoning and a splash of water.",
    feeds: [8, 11, 13, 16, 19, 24],
  },
  {
    id: "pot",
    name: "One big pot: soup or chili",
    makes: "6 servings",
    time: "15 min hands-on, 30-45 min simmer",
    how: [
      "Cook the soup or chili in a 5-6 qt pot as written in the recipe.",
      "Cool quickly: ladle into shallow containers and refrigerate within 2 hours.",
      "Portion into wide-mouth jars, leaving an inch of room at the top, and label with the date.",
    ],
    store: "3-4 days in the refrigerator.",
    freeze: "2-3 months. Freeze jars upright, then thaw overnight in the refrigerator.",
    reheat: "Warm on the stove until steaming hot, 165 F. Eat it as a stand-alone meal.",
    feeds: [7, 16, 17, 30],
  },
  {
    id: "eggs",
    name: "Hard-boiled eggs",
    makes: "1 dozen",
    time: "15 min",
    how: [
      "Place the eggs in a pot, cover with cold water and bring to a boil.",
      "Turn off the heat, cover and let stand 10-12 minutes.",
      "Cool in ice water and keep unpeeled.",
    ],
    store: "Up to 7 days, unpeeled, in the refrigerator.",
    freeze: "Do not freeze.",
    reheat: "Eat cold. Peel just before eating.",
    feeds: [4, 6],
  },
  {
    id: "patties",
    name: "Turkey patties",
    makes: "16 patties from 2 lb",
    time: "20 min",
    how: [
      "Mix the patty recipe and shape into patties.",
      "Cook all of them in a nonstick pan, 4-5 minutes per side, until 165 F. Or freeze half raw with parchment between them.",
      "Cool the cooked patties on a rack before packing.",
    ],
    store: "3-4 days cooked in the refrigerator.",
    freeze: "2-3 months. Cooked or raw.",
    reheat: "Warm in a dry pan 2 minutes per side.",
    feeds: [1, 2],
  },
  {
    id: "veg",
    name: "Roasted vegetable tray",
    makes: "2 trays",
    time: "10 min hands-on, 20-25 min in the oven",
    how: [
      "Cut broccoli, zucchini, peppers or asparagus into even pieces. Season with salt, pepper and garlic powder.",
      "Roast at 425 F in one layer, 15-25 minutes depending on the vegetable, until browned at the edges.",
      "Cool before packing so they do not steam in the container.",
    ],
    store: "3-4 days in the refrigerator.",
    freeze: "Not recommended. They turn soft.",
    reheat: "Warm in a dry pan or 5 minutes at 400 F.",
    feeds: [9, 10, 28, 14],
  },
  {
    id: "cauli",
    name: "Riced cauliflower",
    makes: "4-5 cups from one head",
    time: "5 min",
    how: [
      "Cut the cauliflower into florets and pulse in a food processor until rice-sized.",
      "Store raw in a container with a paper towel. Cook only what you need for 3-5 minutes in a dry nonstick pan.",
    ],
    store: "3-4 days raw in the refrigerator.",
    freeze: "2-3 months raw, flat in a bag.",
    reheat: "Sauté in a dry pan, no thawing needed.",
    feeds: [12, 24, 30],
  },
  {
    id: "fresh",
    name: "Fresh bases: dressing, salsa and cut vegetables",
    makes: "A week of salads and snack sticks",
    time: "25 min",
    how: [
      "Shake the cider vinaigrette in a jar. Shake again before each use.",
      "Cut cucumbers, jicama, carrots, celery and peppers. Pack dry with a paper towel.",
      "Make guacamole and pico de gallo the day you eat them. Press plastic wrap onto the guacamole.",
    ],
    store: "Dressing 1 week. Cut vegetables 3-5 days. Pico 2-3 days. Guacamole 1-2 days.",
    freeze: "Do not freeze any of these.",
    reheat: "Serve cold or at room temperature.",
    feeds: [5, 25, 26, 31],
  },
];

export const BATCH_ORDER: { at: string; text: string }[] = [
  { at: "0:00", text: "Heat the oven to 425 F. Get the eggs on the stove. Clear the counter and set out sheet pans and containers." },
  { at: "0:10", text: "Oven items first: chicken and vegetable trays go in. Hard-boil the eggs while you work." },
  { at: "0:25", text: "Stove items next: brown the turkey, or start the soup or chili pot. They run without you." },
  { at: "0:40", text: "Cold prep while everything cooks: wash greens, shred cabbage, chop vegetables, rice the cauliflower, shake the dressing." },
  { at: "1:10", text: "Pull everything out. Shred the chicken while it is warm. Ice the eggs." },
  { at: "1:20", text: "Cool in shallow containers, then pack, label with tape and date, and refrigerate within 2 hours." },
  { at: "1:30", text: "Wipe down the counters and wash the cutting boards. The kitchen is ready for the week." },
];
