// Generated from the approved canvas, then maintained by hand. Grab-and-go meals and Publix label checks.

export type GoMeal = {
  name: string;
  items: { item: string; where: string }[];
  assemble: string;
  counts?: string;
  note?: string;
};

export const GO_MEALS: GoMeal[] = [
  {
    name: "Turkey-avocado lettuce wraps",
    items: [
      { item: "GreenWise Oven Roasted Turkey Breast", where: "Deli or packaged lunch meat" },
      { item: "Avocados", where: "Produce" },
      { item: "Romaine or butter lettuce", where: "Produce" },
      { item: "Cucumber", where: "Produce" },
    ],
    assemble: "Lay slices of turkey in lettuce leaves, add avocado and cucumber, and season with a pinch of salt.",
    note: "Listing shows turkey, water, native potato starch and sea salt.",
  },
  {
    name: "Egg and olive snack box",
    items: [
      { item: "Vital Farms Pasture Raised Hard Boiled Eggs (pre-peeled bag)", where: "Egg or deli case" },
      { item: "Cherry tomatoes", where: "Produce" },
      { item: "Olives", where: "Olive bar or aisle" },
      { item: "Avocado", where: "Produce" },
    ],
    assemble: "Pack the eggs, tomatoes, olives and half an avocado in a box with a pinch of salt.",
    note: "Eggs, water and citric acid. You can skip the bag and use your own hard-boiled eggs.",
  },
  {
    name: "Guac and veggie plate with turkey roll-ups",
    items: [
      { item: "Publix Deli Guacamole, Mild", where: "Deli or produce case" },
      { item: "Bell peppers, celery, baby carrots, cucumber", where: "Produce (buy loose, not the tray with dip)" },
      { item: "GreenWise Oven Roasted Turkey Breast", where: "Deli or packaged lunch meat" },
    ],
    assemble: "Roll turkey slices around a spoonful of guacamole and dip the vegetables.",
    note: "Listing shows avocado, onion, jalapeno, sea salt, garlic puree (garlic, water, citric acid, starch), lime juice concentrate and cilantro. Eat within 1-2 days of opening.",
  },
  {
    name: "Tuna-avocado boats",
    items: [
      { item: "Canned tuna packed in water", where: "Canned fish aisle" },
      { item: "Avocados", where: "Produce" },
      { item: "Celery", where: "Produce" },
    ],
    assemble: "Mix drained tuna with diced celery and a splash of apple cider vinegar from home, then spoon into avocado halves.",
    note: "Check that the label lists only tuna, water and salt.",
  },
  {
    name: "Sauerkraut protein plate",
    items: [
      { item: "Bubbies Sauerkraut", where: "Refrigerated pickles and deli" },
      { item: "GreenWise Oven Roasted Turkey Breast", where: "Deli or packaged lunch meat" },
      { item: "Hard-boiled eggs", where: "Egg case or your own" },
      { item: "Pickles (check for no added sugar)", where: "Pickle aisle" },
    ],
    assemble: "Plate everything cold. Add the sauerkraut after warming anything else.",
    note: "Listing shows cabbage, water and salt, with no added sugar. Fermented with natural cultures.",
  },
  {
    name: "Big greens bowl",
    items: [
      { item: "Plain spinach or romaine, bagged (no kit with dressing or toppings)", where: "Produce" },
      { item: "Hard-boiled eggs", where: "Egg case or your own" },
      { item: "GreenWise Oven Roasted Turkey Breast", where: "Deli or packaged lunch meat" },
      { item: "Avocado and cherry tomatoes", where: "Produce" },
    ],
    assemble: "Build the bowl and dress it with apple cider vinegar and salt from a small bottle you carry. Skip the kit dressings, which usually contain sugar.",
  },
  {
    name: "Canned wild salmon and cucumber plate",
    items: [
      { item: "Canned wild pink salmon", where: "Canned fish aisle" },
      { item: "Cucumber and cherry tomatoes", where: "Produce" },
      { item: "Olives", where: "Olive bar or aisle" },
    ],
    assemble: "Drain the salmon, flake it onto the plate and add the vegetables with a splash of apple cider vinegar.",
    note: "Look for a label with only salmon and salt.",
  },
  {
    name: "Cold chicken and crunch box",
    items: [
      { item: "Publix Deli Original Oven Roasted Chicken, or your own cooked chicken", where: "Hot deli case" },
      { item: "Bell pepper strips, cucumber, cherry tomatoes", where: "Produce" },
    ],
    assemble: "Pull the meat off the bone, chill it, and pack it with the raw vegetables.",
    note: "This is the one judgment call. The listing shows seasoning with salt, sugar and cornstarch, plus vegetable oil. Choose meal 1 or 5 for zero added sugar, or use chicken you cooked yourself.",
  },
  {
    name: "Mini pepper nacho box",
    items: [
      { item: "Mini sweet peppers", where: "Produce" },
      { item: "Publix Deli Guacamole, Mild", where: "Deli or produce case" },
      { item: "GreenWise Oven Roasted Turkey Breast", where: "Deli or packaged lunch meat" },
      { item: "Pico de gallo with no added sugar (check the label), or diced tomato", where: "Produce or deli case" },
    ],
    assemble: "Halve the peppers lengthwise, fill with chopped turkey, guacamole and pico. This is the chip-free nacho.",
  },
  {
    name: "Popcorn and protein box",
    items: [
      { item: "SkinnyPop Original or GreenWise Organic Salted Popcorn, single-serve or a measured 1 oz", where: "Chip and snack aisle" },
      { item: "Hard-boiled eggs", where: "Egg case or your own" },
      { item: "Cucumber rounds and olives", where: "Produce and olive bar" },
    ],
    assemble: "Measure one serving of popcorn into the box and pack the eggs, cucumber and olives alongside.",
    counts: "Popcorn is in the handout's 12-21% carb tier: 2-3 times per week.",
    note: "SkinnyPop Original lists popcorn, sunflower oil and salt. GreenWise Organic Salted lists organic popcorn, organic sunflower oil and pink salt.",
  },
];

export const VERIFIED: { product: string; ingredients: string; link: string }[] = [
  {
    product: "GreenWise Oven Roasted Turkey Breast",
    ingredients: "Turkey, water, native potato starch, sea salt",
    link: "https://www.publix.com/pd/greenwise-turkey-breast-oven-roasted/RIO-PCI-525789",
  },
  {
    product: "Vital Farms Pasture Raised Hard Boiled Eggs",
    ingredients: "Medium hard boiled eggs, water, citric acid",
    link: "https://www.publix.com/pd/vital-farms-pasture-raised-hard-boiled-eggs/RIO-PCI-617537",
  },
  {
    product: "Bubbies Sauerkraut",
    ingredients: "Cabbage, water, salt (no added sugar)",
    link: "https://www.publix.com/pd/bubbies-sauerkraut/RIO-PCI-155279",
  },
  {
    product: "Publix Deli Mild Guacamole",
    ingredients: "Avocado, onion, jalapeno, sea salt, garlic puree, lime juice concentrate, cilantro",
    link: "https://delivery.publix.com/landing?postal_code=33434&product_id=379385&region_id=640804258&retailer_id=57",
  },
  {
    product: "SkinnyPop Original Popcorn",
    ingredients: "Popcorn, sunflower oil, salt",
    link: "https://www.publix.com/pd/skinnypop-original-popcorn/RIO-PCI-180372",
  },
  {
    product: "GreenWise Organic Salted Popcorn",
    ingredients: "Organic popcorn, organic sunflower oil, pink salt",
    link: "https://smartlabel.syndigo.com/id/41d7ed8e-b0bf-4057-a4df-cf96f9e86d5e",
  },
  {
    product: "Publix Deli Original Oven Roasted Chicken (judgment call)",
    ingredients: "Chicken with up to 15% solution of water and seasoning (cornstarch, natural flavors, salt, sugar, spices), vegetable oil",
    link: "https://www.publix.com/pd/publix-deli-original-oven-roasted-chicken---hot/RIO-HC1-119882",
  },
  {
    product: "Boar's Head Ovengold Roasted Turkey Breast (avoid)",
    ingredients: "Contains sugar, dextrose, cane sugar and honey in the coating",
    link: "https://www.publix.com/pd/boars-head-ovengold-roasted-turkey-breast/RIO-DSM-100234",
  },
];
