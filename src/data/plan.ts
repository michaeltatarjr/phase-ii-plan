// Generated from the approved canvas, then maintained by hand. The three-week plan.

export type When = "Morning" | "Midday" | "Afternoon" | "Evening";
export const WHEN_ORDER: When[] = ["Morning", "Midday", "Afternoon", "Evening"];
export type ExtraKind = "Shop" | "Prep" | "Chore";

export type Entry = { id: number | string; left?: boolean; note?: string };
export type Meal = Entry[];
export type Extra = { when: When; kind: ExtraKind; text: string };
export type Day = {
  name: string;
  B: Meal;
  L: Meal;
  D: Meal;
  S: Meal;
  extras?: Extra[];
};

export const r = (id: number, note?: string): Entry => ({ id, note });
export const lo = (id: number, note?: string): Entry => ({ id, left: true, note });
export const sn = (id: string): Entry => ({ id });

export const WEEKS: Day[][] = [
  // ---------------- Week 1 ----------------
  [
    {
      name: "Sunday",
      B: [r(3)],
      L: [r(5)],
      D: [r(9, "Roast all 8 thighs so there are leftovers for Monday lunch.")],
      S: [sn("veg")],
      extras: [
        { when: "Morning", kind: "Shop", text: "Grocery shop for Week 1 (Shopping tab)" },
        { when: "Afternoon", kind: "Prep", text: "Run the Sunday prep session (Prep guide tab) and mix the taco seasoning jar" },
        { when: "Afternoon", kind: "Prep", text: "Bake a tray of sweet potato chips (#33) for Monday's snack" },
      ],
    },
    {
      name: "Monday",
      B: [r(1)],
      L: [lo(9, "Cold or reheated, with the jicama-cucumber salad."), r(25)],
      D: [r(22), r(26, "Serve the fajitas in lettuce leaves with guac and pico.")],
      S: [r(33, "Baked Sunday afternoon. Keep them airtight.")],
    },
    {
      name: "Tuesday",
      B: [r(21)],
      L: [r(8)],
      D: [r(10)],
      S: [sn("apple")],
      extras: [
        { when: "Evening", kind: "Prep", text: "Cook the lentil soup (#17) after dinner. It is tomorrow's lunch" },
      ],
    },
    {
      name: "Wednesday",
      B: [r(3)],
      L: [lo(17, "Made Tuesday evening. Eat it as a stand-alone meal.")],
      D: [r(24, "Cook a double batch for Thursday lunch.")],
      S: [r(31)],
    },
    {
      name: "Thursday",
      B: [r(20)],
      L: [lo(24, "Over warmed cauliflower rice.")],
      D: [r(23)],
      S: [sn("egg")],
    },
    {
      name: "Friday",
      B: [r(2)],
      L: [r(7, "Eat it as a stand-alone meal.")],
      D: [r(27), r(28)],
      S: [sn("nuts")],
      extras: [
        { when: "Afternoon", kind: "Prep", text: "Shred about 3 cups of the soup chicken and refrigerate it for Saturday's tinga" },
      ],
    },
    {
      name: "Saturday",
      B: [r(4)],
      L: [r(29)],
      D: [r(16, "Freeze half the chili in single-serve jars.")],
      S: [r(36)],
      extras: [
        { when: "Afternoon", kind: "Prep", text: "Write the Week 2 grocery list" },
        { when: "Evening", kind: "Chore", text: "Clear out the refrigerator before Sunday's shop" },
      ],
    },
  ],
  // ---------------- Week 2 ----------------
  [
    {
      name: "Sunday",
      B: [r(2)],
      L: [r(6)],
      D: [r(11, "Make extra sauce for Monday lunch.")],
      S: [r(31)],
      extras: [
        { when: "Morning", kind: "Shop", text: "Grocery shop for Week 2 (Shopping tab)" },
        { when: "Afternoon", kind: "Prep", text: "Run the Sunday prep session (Prep guide tab)" },
      ],
    },
    {
      name: "Monday",
      B: [r(21)],
      L: [lo(11, "Zucchini noodles with the leftover sauce.")],
      D: [r(12)],
      S: [sn("apple")],
    },
    {
      name: "Tuesday",
      B: [r(1)],
      L: [r(5)],
      D: [r(27), r(28)],
      S: [r(34)],
      extras: [{ when: "Afternoon", kind: "Prep", text: "Bake the nacho kale chips (#34) for tonight's snack" }],
    },
    {
      name: "Wednesday",
      B: [r(20)],
      L: [r(8)],
      D: [r(14, "Make a double batch for Thursday lunch.")],
      S: [sn("nuts")],
    },
    {
      name: "Thursday",
      B: [r(3)],
      L: [lo(14, "Reheat gently or eat cold."), r(25)],
      D: [r(18, "Make a double batch for Friday lunch.")],
      S: [sn("jerky")],
    },
    {
      name: "Friday",
      B: [r(2)],
      L: [lo(18)],
      D: [r(23)],
      S: [sn("egg")],
    },
    {
      name: "Saturday",
      B: [r(4)],
      L: [r(22)],
      D: [r(30, "Eat it as a stand-alone meal. Freeze the leftovers.")],
      S: [r(36)],
      extras: [
        { when: "Afternoon", kind: "Prep", text: "Write the Week 3 grocery list" },
        { when: "Evening", kind: "Chore", text: "Clear out the refrigerator before Sunday's shop" },
      ],
    },
  ],
  // ---------------- Week 3 ----------------
  [
    {
      name: "Sunday",
      B: [r(3)],
      L: [r(7, "Eat it as a stand-alone meal.")],
      D: [r(15, "Stuff 4 breasts so there are leftovers for Monday lunch.")],
      S: [r(32)],
      extras: [
        { when: "Morning", kind: "Shop", text: "Grocery shop for Week 3 (Shopping tab)" },
        { when: "Afternoon", kind: "Prep", text: "Run the Sunday prep session (Prep guide tab)" },
        { when: "Evening", kind: "Prep", text: "Shred about 3 cups of the soup chicken and refrigerate it for Tuesday's tinga" },
      ],
    },
    {
      name: "Monday",
      B: [r(1)],
      L: [lo(15), r(25)],
      D: [r(24)],
      S: [sn("apple")],
    },
    {
      name: "Tuesday",
      B: [r(20)],
      L: [r(29)],
      D: [r(10)],
      S: [sn("egg")],
      extras: [
        { when: "Evening", kind: "Prep", text: "Cook the lentil soup (#17) after dinner. It is tomorrow's lunch" },
      ],
    },
    {
      name: "Wednesday",
      B: [r(21)],
      L: [lo(17, "Made Tuesday evening. Eat it as a stand-alone meal.")],
      D: [r(19)],
      S: [sn("olives")],
    },
    {
      name: "Thursday",
      B: [r(2)],
      L: [r(8)],
      D: [r(13)],
      S: [sn("nuts")],
    },
    {
      name: "Friday",
      B: [r(3)],
      L: [r(6)],
      D: [r(22), r(26, "Serve the fajitas in lettuce leaves with guac and pico.")],
      S: [r(35)],
      extras: [{ when: "Afternoon", kind: "Prep", text: "Slice and bake the oven potato chips (#35) for tonight's snack" }],
    },
    {
      name: "Saturday",
      B: [r(4)],
      L: [r(5)],
      D: [r(16, "Freeze half the chili in single-serve jars.")],
      S: [r(36)],
      extras: [
        { when: "Evening", kind: "Prep", text: "Week 3 is done. Sunday starts Week 1 again, so write the Week 1 grocery list" },
      ],
    },
  ],
];
