// Generated from the approved canvas, then maintained by hand. Chip swaps.

export const CHIP_PICKUP: { swap: string; buy: string; fit: string }[] = [
  {
    swap: "Scoop with raw vegetables instead of tortilla chips",
    buy: "Publix Deli Guacamole, Mild, plus mini sweet peppers, cucumbers, celery, radishes, baby carrots and endive leaves. Cut a jicama at home (#31).",
    fit: "Unlimited",
  },
  {
    swap: "Popcorn for the corn-chip crunch",
    buy: "SkinnyPop Original (popcorn, sunflower oil, salt) or GreenWise Organic Salted Popcorn (organic popcorn, organic sunflower oil, pink salt). Measure one 1-oz serving into a bowl.",
    fit: "Popcorn is on the handout in the 12-21% carb tier: 2-3 times per week",
  },
  {
    swap: "Salty, briny crunch",
    buy: "Olives from the olive bar, pickles (check the label for sugar), and Bubbies Sauerkraut (cabbage, water, salt).",
    fit: "Unlimited",
  },
  {
    swap: "Salty chew",
    buy: "Jerky with no added sugar or soy, or a handful of nuts (no peanuts).",
    fit: "Limited: 1-2 times per week each",
  },
  {
    swap: "Sweet potato chips (judgment call)",
    buy: "Jackson's Sea Salt Sweet Potato Chips, kettle cooked in avocado oil. They are sweet potato, but fried in avocado oil, which is not on the handout's oil list. Read the label before you buy.",
    fit: "Treat as one oil use, no more than once a week",
  },
];

export const CHIP_AVOID: { item: string; why: string }[] = [
  { item: "Tortilla and corn chips", why: "Processed grain, which the handout excludes" },
  { item: "Potato chips", why: "Fried and processed. Potatoes are also limited to 2-3 times per week" },
  {
    item: "Terra Real Vegetable Chips",
    why: "The Publix listing shows canola, safflower and/or sunflower oil, and root vegetables such as taro and yuca that are not on the handout. The handout says no canola",
  },
  { item: "Veggie straws and puffs", why: "Usually made from potato starch or flour. Read the label if you want to check" },
  { item: "Flavored popcorn (kettle, caramel, white cheddar)", why: "Added sugar, dairy and flavorings. Stick to the plain salted versions above" },
];

export const CRAVINGS: { want: string; first: number[]; also: string }[] = [
  { want: "Corn chips with salsa or guac", first: [31, 32], also: "Publix guac with mini sweet peppers and cucumber rounds" },
  { want: "Potato chips", first: [33, 35], also: "Popcorn (#36) if you want it salty and light" },
  { want: "A handful while watching TV", first: [36, 34], also: "Olives, pickles, or a small handful of nuts" },
  { want: "A crunch at lunch", first: [31], also: "Cucumber rounds, jicama sticks or celery" },
  { want: "Nachos", first: [32], also: "Pico and guac with turkey in lettuce cups (#24)" },
];
