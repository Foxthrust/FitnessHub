const dom = {
  healthForm: document.getElementById("health-form"),
  planForm: document.getElementById("plan-form"),
  goalPanel: document.getElementById("goal-panel"),
  healthFeedback: document.getElementById("health-feedback"),
  planFeedback: document.getElementById("plan-feedback"),
  reportContent: document.getElementById("report-content"),
  mealContent: document.getElementById("meal-content"),
  workoutContent: document.getElementById("workout-content"),
  downloadReport: document.getElementById("download-report"),
  downloadMeal: document.getElementById("download-meal"),
  downloadWorkout: document.getElementById("download-workout"),
  downloadAll: document.getElementById("download-all"),
  age: document.getElementById("age"),
  sex: document.getElementById("sex"),
  weight: document.getElementById("weight"),
  height: document.getElementById("height"),
  unitSystem: document.getElementById("unit-system"),
  weightUnitLegacy: document.getElementById("weight-unit"),
  heightUnitLegacy: document.getElementById("height-unit"),
  weightLabelUnit: document.getElementById("weight-label-unit"),
  heightLabelUnit: document.getElementById("height-label-unit"),
  activity: document.getElementById("activity"),
  goal: document.getElementById("goal"),
  diet: document.getElementById("diet"),
  mealsPerDay: document.getElementById("meals-per-day")
};

const state = {
  report: null,
  plan: null
};

const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9
};

const GOAL_CONFIG = {
  gain: {
    label: "Gain Weight",
    calorieDelta: 320,
    targetBmi: 22,
    weeklyChange: 0.25,
    macros: { carbs: 45, protein: 25, fat: 30 }
  },
  lose: {
    label: "Lose Weight",
    calorieDelta: -500,
    targetBmi: 22.5,
    weeklyChange: 0.5,
    macros: { carbs: 35, protein: 35, fat: 30 }
  },
  build: {
    label: "Build Muscle",
    calorieDelta: 220,
    targetBmi: 23,
    weeklyChange: 0.2,
    macros: { carbs: 40, protein: 30, fat: 30 }
  },
  ripped: {
    label: "Get Ripped",
    calorieDelta: -320,
    targetBmi: 21,
    weeklyChange: 0.35,
    macros: { carbs: 30, protein: 40, fat: 30 }
  }
};

const RESTRICTION_NOTES = {
  "gluten-free": "Use certified gluten-free oats, grains, sauces, and condiments.",
  "dairy-free": "Swap milk/yogurt/cheese with unsweetened soy, almond, or coconut options.",
  "nut-free": "Replace nuts with seeds, toasted chickpeas, or roasted edamame.",
  halal: "Use halal-certified meat and avoid non-compliant sauces or gelatin products.",
  "low-sodium": "Keep sodium near 1500-2000 mg/day and avoid heavily processed foods."
};

const DIET_TEMPLATES = {
  regular: [
    {
      title: "Breakfast",
      description: "Eggs or Greek yogurt with fruit and whole-grain toast."
    },
    {
      title: "Lunch",
      description: "Lean protein, rice or potatoes, and mixed vegetables."
    },
    {
      title: "Dinner",
      description: "Protein-centered plate with vegetables and quality carbs."
    },
    {
      title: "Snack 1",
      description: "Protein shake or yogurt with fruit."
    },
    {
      title: "Snack 2",
      description: "Cottage cheese or hummus with whole-grain crackers."
    }
  ],
  omnivore: [
    {
      title: "Breakfast",
      description: "Egg scramble with spinach, oats, berries, and chia seeds."
    },
    {
      title: "Lunch",
      description: "Grilled chicken, quinoa, roasted vegetables, and olive oil vinaigrette."
    },
    {
      title: "Dinner",
      description: "Salmon, sweet potato wedges, and mixed green salad."
    },
    {
      title: "Snack 1",
      description: "Protein smoothie with banana, whey, and peanut butter."
    },
    {
      title: "Snack 2",
      description: "Greek yogurt bowl with cinnamon, pumpkin seeds, and kiwi."
    }
  ],
  mediterranean: [
    {
      title: "Breakfast",
      description: "Greek yogurt, walnuts, fresh fruit, and a drizzle of honey."
    },
    {
      title: "Lunch",
      description: "Chickpea-tuna bowl with cucumber, tomato, olives, and lemon dressing."
    },
    {
      title: "Dinner",
      description: "Baked cod, herbed couscous, grilled zucchini, and arugula."
    },
    {
      title: "Snack 1",
      description: "Hummus with carrots, peppers, and whole-grain pita."
    },
    {
      title: "Snack 2",
      description: "Ricotta with berries and dark chocolate shavings."
    }
  ],
  vegetarian: [
    {
      title: "Breakfast",
      description: "Overnight oats with soy milk, flaxseed, and sliced pear."
    },
    {
      title: "Lunch",
      description: "Lentil and quinoa power bowl with kale and tahini dressing."
    },
    {
      title: "Dinner",
      description: "Tofu stir-fry with brown rice, broccoli, and sesame-lime sauce."
    },
    {
      title: "Snack 1",
      description: "Cottage cheese with pineapple and pumpkin seeds."
    },
    {
      title: "Snack 2",
      description: "Edamame, fruit, and whole-grain crackers."
    }
  ],
  vegan: [
    {
      title: "Breakfast",
      description: "Protein oats with almond milk, banana, hemp hearts, and cinnamon."
    },
    {
      title: "Lunch",
      description: "Tempeh burrito bowl with black beans, rice, salsa, and avocado."
    },
    {
      title: "Dinner",
      description: "Red lentil pasta with mushroom ragu and roasted broccoli."
    },
    {
      title: "Snack 1",
      description: "Smoothie with pea protein, berries, oats, and spinach."
    },
    {
      title: "Snack 2",
      description: "Roasted chickpeas, apple slices, and sunflower seed butter."
    }
  ],
  keto: [
    {
      title: "Breakfast",
      description: "Omelet with avocado, mushrooms, and olive oil sauteed greens."
    },
    {
      title: "Lunch",
      description: "Chicken thigh salad with feta, cucumber, olive tapenade, and seeds."
    },
    {
      title: "Dinner",
      description: "Beef stir-fry with cauliflower rice and zucchini noodles."
    },
    {
      title: "Snack 1",
      description: "Boiled eggs, turkey slices, and cucumber sticks."
    },
    {
      title: "Snack 2",
      description: "Coconut yogurt with cacao nibs and chia."
    }
  ],
  pescatarian: [
    {
      title: "Breakfast",
      description: "Skyr bowl with granola, berries, and flaxseed."
    },
    {
      title: "Lunch",
      description: "Seared tuna salad with quinoa, snap peas, and sesame dressing."
    },
    {
      title: "Dinner",
      description: "Shrimp and vegetable stir-fry with jasmine rice."
    },
    {
      title: "Snack 1",
      description: "Smoked salmon rye crisp with cucumber and dill yogurt."
    },
    {
      title: "Snack 2",
      description: "Protein shake and mixed fruit cup."
    }
  ]
};

const WORKOUT_TEMPLATES = {
  gain: {
    bodyweight: [
      {
        day: "Day 1 - Push Strength",
        items: [
          "Tempo push-ups: 5 x 8-12",
          "Pike push-ups: 4 x 8-10",
          "Chair dips: 4 x 12",
          "Plank shoulder taps: 3 x 20"
        ]
      },
      {
        day: "Day 2 - Lower Body Power",
        items: [
          "Bulgarian split squats: 5 x 10 each",
          "Single-leg hip thrusts: 4 x 12",
          "Jump squats: 4 x 12",
          "Calf raises: 4 x 20"
        ]
      },
      {
        day: "Day 3 - Pull + Core",
        items: [
          "Towel rows: 5 x 10",
          "Reverse snow angels: 4 x 15",
          "Superman holds: 4 x 30 sec",
          "Hollow body hold: 4 x 25 sec"
        ]
      },
      {
        day: "Day 4 - Full Body Hypertrophy",
        items: [
          "Diamond push-ups: 4 x 8-10",
          "Step-ups: 4 x 14 each",
          "Glute bridge march: 4 x 16",
          "Mountain climbers: 3 x 45 sec"
        ]
      },
      {
        day: "Day 5 - Recovery + Mobility",
        items: [
          "Mobility flow: 20 min",
          "Zone 2 walk: 30 min",
          "Stretching: hips, chest, hamstrings"
        ]
      }
    ],
    gym: [
      {
        day: "Day 1 - Chest + Triceps",
        items: [
          "Barbell bench press: 5 x 5",
          "Incline dumbbell press: 4 x 8",
          "Cable flyes: 3 x 12",
          "Triceps rope pushdowns: 4 x 12"
        ]
      },
      {
        day: "Day 2 - Legs",
        items: [
          "Back squats: 5 x 5",
          "Romanian deadlift: 4 x 8",
          "Leg press: 4 x 12",
          "Standing calf raises: 4 x 15"
        ]
      },
      {
        day: "Day 3 - Back + Biceps",
        items: [
          "Deadlift: 4 x 5",
          "Lat pulldown: 4 x 10",
          "Seated cable row: 4 x 10",
          "EZ-bar curl: 4 x 12"
        ]
      },
      {
        day: "Day 4 - Shoulders + Core",
        items: [
          "Overhead press: 5 x 6",
          "Lateral raises: 4 x 12",
          "Rear-delt flyes: 4 x 12",
          "Cable crunches: 4 x 15"
        ]
      },
      {
        day: "Day 5 - Active Recovery",
        items: [
          "Light cardio: 20 min",
          "Mobility + foam rolling: 20 min",
          "Optional accessory weak-point work: 15 min"
        ]
      }
    ]
  },
  lose: {
    bodyweight: [
      {
        day: "Day 1 - Conditioning Circuit",
        items: [
          "Bodyweight squats: 4 x 20",
          "Push-ups: 4 x 12",
          "Alternating reverse lunges: 4 x 16",
          "Plank: 4 x 45 sec"
        ]
      },
      {
        day: "Day 2 - HIIT",
        items: [
          "Burpees: 8 rounds x 20 sec on / 40 sec off",
          "Mountain climbers: 8 rounds x 20 sec on / 40 sec off",
          "Jumping jacks: 8 rounds x 20 sec on / 40 sec off"
        ]
      },
      {
        day: "Day 3 - Lower Body + Core",
        items: [
          "Split squats: 4 x 12 each",
          "Single-leg RDL reach: 4 x 10 each",
          "Glute bridge: 4 x 15",
          "Dead bug: 4 x 14"
        ]
      },
      {
        day: "Day 4 - Upper Body Endurance",
        items: [
          "Incline push-ups: 4 x 15",
          "Wall handstand hold: 4 x 20 sec",
          "Chair triceps dips: 3 x 15",
          "Side plank: 3 x 35 sec each"
        ]
      },
      {
        day: "Day 5 - Low-Impact Cardio",
        items: [
          "Brisk walking: 40-50 min",
          "Mobility and deep stretching: 20 min"
        ]
      }
    ],
    gym: [
      {
        day: "Day 1 - Full Body Strength",
        items: [
          "Goblet squat: 4 x 10",
          "Bench press: 4 x 8",
          "Seated row: 4 x 10",
          "Farmer carry: 4 x 40m"
        ]
      },
      {
        day: "Day 2 - Cardio Intervals",
        items: [
          "Bike or treadmill: 10 rounds x 1 min hard / 1 min easy",
          "Core finisher: cable rotation + plank"
        ]
      },
      {
        day: "Day 3 - Lower Body",
        items: [
          "Deadlift: 4 x 6",
          "Walking lunges: 4 x 12 each",
          "Leg curl: 3 x 12",
          "Sled push: 6 x 20m"
        ]
      },
      {
        day: "Day 4 - Upper Body",
        items: [
          "Incline dumbbell press: 4 x 10",
          "Lat pulldown: 4 x 10",
          "Cable flyes: 3 x 12",
          "Face pulls: 3 x 15"
        ]
      },
      {
        day: "Day 5 - LISS + Mobility",
        items: [
          "Elliptical or incline walk: 35 min",
          "Mobility + stretching: 20 min"
        ]
      }
    ]
  },
  build: {
    bodyweight: [
      {
        day: "Day 1 - Upper Volume",
        items: [
          "Push-ups: 5 x 12",
          "Pike push-ups: 4 x 10",
          "Close-grip push-ups: 4 x 10",
          "Plank to push-up: 3 x 12"
        ]
      },
      {
        day: "Day 2 - Legs + Plyo",
        items: [
          "Bulgarian split squat: 5 x 10",
          "Jump lunges: 4 x 12",
          "Single-leg glute bridge: 4 x 12",
          "Calf raises: 4 x 20"
        ]
      },
      {
        day: "Day 3 - Back + Core",
        items: [
          "Doorframe rows: 5 x 10",
          "Superman pulses: 4 x 15",
          "Reverse plank: 4 x 35 sec",
          "Hollow rocks: 4 x 20 sec"
        ]
      },
      {
        day: "Day 4 - Full Body Density",
        items: [
          "EMOM 20 min: push-ups, squats, rows, sit-ups",
          "Finisher: burpees 3 x 10"
        ]
      },
      {
        day: "Day 5 - Mobility + Conditioning",
        items: [
          "Mobility flow: 25 min",
          "Jog or cycle: 25 min"
        ]
      }
    ],
    gym: [
      {
        day: "Day 1 - Push",
        items: [
          "Bench press: 4 x 6-8",
          "Incline dumbbell press: 4 x 10",
          "Overhead press: 4 x 8",
          "Triceps extension: 3 x 12"
        ]
      },
      {
        day: "Day 2 - Pull",
        items: [
          "Barbell row: 4 x 8",
          "Lat pulldown: 4 x 10",
          "Chest-supported row: 4 x 10",
          "Hammer curls: 3 x 12"
        ]
      },
      {
        day: "Day 3 - Legs",
        items: [
          "Back squat: 5 x 5",
          "Romanian deadlift: 4 x 8",
          "Leg extension: 3 x 15",
          "Seated calf raises: 4 x 15"
        ]
      },
      {
        day: "Day 4 - Upper Hypertrophy",
        items: [
          "Incline press: 4 x 10",
          "Cable row: 4 x 10",
          "Lateral raise: 4 x 15",
          "Rear-delt flyes: 4 x 15"
        ]
      },
      {
        day: "Day 5 - Conditioning",
        items: [
          "Rowing machine intervals: 20 min",
          "Core circuit: 3 rounds"
        ]
      }
    ]
  },
  ripped: {
    bodyweight: [
      {
        day: "Day 1 - Metabolic Upper",
        items: [
          "Push-up ladder: 6 sets",
          "Pike push-ups: 4 x 10",
          "Mountain climbers: 4 x 45 sec",
          "Plank: 4 x 60 sec"
        ]
      },
      {
        day: "Day 2 - Legs + Core",
        items: [
          "Squat pulses: 4 x 25",
          "Walking lunges: 4 x 18",
          "Jump squats: 4 x 14",
          "V-ups: 4 x 15"
        ]
      },
      {
        day: "Day 3 - HIIT",
        items: [
          "10 rounds: 20 sec burpees / 40 sec rest",
          "10 rounds: 20 sec skaters / 40 sec rest",
          "Cool-down walk: 15 min"
        ]
      },
      {
        day: "Day 4 - Full Body Cut",
        items: [
          "Circuit x 5 rounds: push-ups, lunges, rows, plank",
          "Tempo sit-ups: 3 x 20"
        ]
      },
      {
        day: "Day 5 - Recovery",
        items: [
          "Zone 2 cardio: 35 min",
          "Mobility + breathing: 20 min"
        ]
      }
    ],
    gym: [
      {
        day: "Day 1 - Push + Finisher",
        items: [
          "Incline bench press: 4 x 8",
          "Cable chest fly: 4 x 12",
          "Overhead press: 4 x 8",
          "Battle ropes: 6 x 30 sec"
        ]
      },
      {
        day: "Day 2 - Legs",
        items: [
          "Front squat: 4 x 8",
          "Romanian deadlift: 4 x 10",
          "Walking lunges: 4 x 12 each",
          "Sled push: 6 x 20m"
        ]
      },
      {
        day: "Day 3 - Pull + Core",
        items: [
          "Pull-ups or assisted pull-ups: 4 x 8",
          "Seated row: 4 x 10",
          "Face pulls: 4 x 15",
          "Hanging leg raises: 4 x 12"
        ]
      },
      {
        day: "Day 4 - Conditioning",
        items: [
          "Treadmill intervals: 24 min",
          "Kettlebell swings: 5 x 20",
          "Air bike sprint: 8 rounds"
        ]
      },
      {
        day: "Day 5 - Pump + Mobility",
        items: [
          "Upper body pump circuit: 4 rounds",
          "Stretching and mobility: 25 min"
        ]
      }
    ]
  }
};

function toKg(weight, unit) {
  return unit === "lb" ? weight * 0.45359237 : weight;
}

function toCm(height, unit) {
  return unit === "in" ? height * 2.54 : height;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function fixed(value, digits = 1) {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function integer(value) {
  return Math.round(value).toLocaleString("en-US");
}

function titleCase(value) {
  return String(value || "")
    .replace(/-/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

function bmiCategory(value) {
  if (value < 18.5) return "Underweight";
  if (value < 25) return "Healthy";
  if (value < 30) return "Overweight";
  return "Obesity";
}

function suggestedGoalBmiFromCurrent(bmi) {
  if (bmi < 18.5) return 21.5;
  if (bmi < 25) return 22;
  if (bmi < 30) return 23;
  return 24;
}

function adjustedGoalBmi(goalKey, currentBmi) {
  const base = GOAL_CONFIG[goalKey].targetBmi;

  if (goalKey === "gain" && currentBmi > 26) {
    return 22.5;
  }

  if (goalKey === "lose" && currentBmi < 21) {
    return 21.5;
  }

  if (goalKey === "ripped" && currentBmi < 19) {
    return 20.5;
  }

  return base;
}

function setFeedback(element, message, type = "") {
  element.textContent = message;
  element.className = "form-feedback";
  if (type) {
    element.classList.add(type);
  }
}

function collectRestrictions() {
  return Array.from(document.querySelectorAll('input[name="restriction"]:checked')).map(
    (item) => item.value
  );
}

function resolveUnitSystem() {
  if (dom.unitSystem && ["imperial", "metric"].includes(dom.unitSystem.value)) {
    return dom.unitSystem.value;
  }

  const legacyWeight = dom.weightUnitLegacy ? dom.weightUnitLegacy.value : "";
  const legacyHeight = dom.heightUnitLegacy ? dom.heightUnitLegacy.value : "";

  if (legacyWeight === "kg" || legacyHeight === "cm") {
    return "metric";
  }

  return "imperial";
}

function getInputUnits(unitSystem) {
  return unitSystem === "metric"
    ? { weightUnit: "kg", heightUnit: "cm" }
    : { weightUnit: "lb", heightUnit: "in" };
}

function syncUnitHints() {
  const unitSystem = resolveUnitSystem();
  const metric = unitSystem === "metric";

  if (dom.unitSystem && dom.unitSystem.value !== unitSystem) {
    dom.unitSystem.value = unitSystem;
  }

  if (dom.weightUnitLegacy) {
    dom.weightUnitLegacy.value = metric ? "kg" : "lb";
  }

  if (dom.heightUnitLegacy) {
    dom.heightUnitLegacy.value = metric ? "cm" : "in";
  }

  if (dom.weightLabelUnit) {
    dom.weightLabelUnit.textContent = metric ? "kg" : "lb";
  }

  if (dom.heightLabelUnit) {
    dom.heightLabelUnit.textContent = metric ? "cm" : "in";
  }

  if (metric) {
    dom.weight.placeholder = "e.g. 72";
    dom.weight.min = "25";
    dom.weight.max = "350";
  } else {
    dom.weight.placeholder = "e.g. 165";
    dom.weight.min = "55";
    dom.weight.max = "770";
  }

  if (metric) {
    dom.height.placeholder = "e.g. 172";
    dom.height.min = "120";
    dom.height.max = "230";
  } else {
    dom.height.placeholder = "e.g. 70";
    dom.height.min = "48";
    dom.height.max = "90";
  }
}

function validateProfile(profile) {
  if (!Number.isFinite(profile.age) || profile.age < 12 || profile.age > 95) {
    return "Please enter an age between 12 and 95.";
  }

  if (!["male", "female", "other"].includes(profile.sex)) {
    return "Please select your sex.";
  }

  if (!Number.isFinite(profile.weight) || profile.weight <= 0) {
    return "Please enter a valid weight.";
  }

  if (!Number.isFinite(profile.height) || profile.height <= 0) {
    return "Please enter a valid height.";
  }

  if (!["imperial", "metric"].includes(profile.unitSystem)) {
    return "Please select a valid unit system.";
  }

  const inputUnits = getInputUnits(profile.unitSystem);
  const weightKg = toKg(profile.weight, inputUnits.weightUnit);
  const heightCm = toCm(profile.height, inputUnits.heightUnit);

  if (weightKg < 25 || weightKg > 350) {
    return "Weight is outside supported range (25-350 kg equivalent).";
  }

  if (heightCm < 120 || heightCm > 230) {
    return "Height is outside supported range (120-230 cm equivalent).";
  }

  return "";
}

function analyzeProfile(profile) {
  const inputUnits = getInputUnits(profile.unitSystem);
  const weightKg = toKg(profile.weight, inputUnits.weightUnit);
  const heightCm = toCm(profile.height, inputUnits.heightUnit);
  const heightM = heightCm / 100;

  const bmi = weightKg / (heightM * heightM);
  const bmrOffset = profile.sex === "male" ? 5 : profile.sex === "female" ? -161 : -78;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * profile.age + bmrOffset;
  const tdee = bmr * ACTIVITY_FACTORS[profile.activity];

  const healthyWeightLow = 18.5 * heightM * heightM;
  const healthyWeightHigh = 24.9 * heightM * heightM;
  const suggestedGoalBmi = suggestedGoalBmiFromCurrent(bmi);
  const suggestedGoalWeight = suggestedGoalBmi * heightM * heightM;

  const hydration = weightKg * 0.033 + (profile.activity === "active" || profile.activity === "athlete" ? 0.35 : 0);

  return {
    age: profile.age,
    sex: profile.sex,
    unitSystem: profile.unitSystem,
    weightKg,
    heightCm,
    heightM,
    bmi,
    bmiCategory: bmiCategory(bmi),
    healthyWeightLow,
    healthyWeightHigh,
    suggestedGoalBmi,
    suggestedGoalWeight,
    bmr,
    tdee,
    hydration,
    proteinFloor: weightKg * 1.2,
    fiberGoal: profile.sex === "male" ? 38 : profile.sex === "female" ? 25 : 30,
    glucoseTargets: {
      fasting: "80-95 mg/dL",
      postMeal: "<140 mg/dL",
      a1c: "<5.7%"
    },
    cholesterolTargets: {
      total: "<200 mg/dL",
      ldl: "<100 mg/dL",
      hdl: profile.sex === "female" ? ">50 mg/dL" : ">40 mg/dL",
      triglycerides: "<150 mg/dL"
    },
    otherTargets: {
      bloodPressure: "<120 / <80 mmHg",
      restingHeartRate: "60-80 bpm",
      sleep: "7-9 hours/night"
    }
  };
}

function resetPlanOutputs() {
  state.plan = null;
  dom.mealContent.className = "placeholder";
  dom.workoutContent.className = "placeholder";
  dom.mealContent.textContent =
    "Complete Step 2 to generate a 7-day meal plan aligned to your calorie and macro goals.";
  dom.workoutContent.textContent =
    "Choose a bodyweight or gym path to get a 4-week routine matched to your goal.";
  dom.downloadMeal.disabled = true;
  dom.downloadWorkout.disabled = true;
  dom.downloadAll.disabled = true;
  setFeedback(dom.planFeedback, "", "");
}

function renderReport(report) {
  dom.reportContent.className = "";
  dom.reportContent.innerHTML = `
    <div class="metric-grid">
      <article class="metric-card">
        <h3>Current BMI</h3>
        <p>${fixed(report.bmi, 1)}</p>
        <span>${report.bmiCategory}</span>
      </article>
      <article class="metric-card">
        <h3>Suggested Goal BMI</h3>
        <p>${fixed(report.suggestedGoalBmi, 1)}</p>
        <span>Estimated goal weight: ${fixed(report.suggestedGoalWeight, 1)} kg</span>
      </article>
      <article class="metric-card">
        <h3>BMR</h3>
        <p>${integer(report.bmr)}</p>
        <span>calories/day at rest</span>
      </article>
      <article class="metric-card">
        <h3>TDEE</h3>
        <p>${integer(report.tdee)}</p>
        <span>maintenance calories/day</span>
      </article>
    </div>

    <div class="list-grid">
      <section class="list-block">
        <h4>Weight + Recovery Targets</h4>
        <ul>
          <li>Healthy weight range: ${fixed(report.healthyWeightLow, 1)} to ${fixed(report.healthyWeightHigh, 1)} kg</li>
          <li>Protein floor: ${fixed(report.proteinFloor, 0)} g/day</li>
          <li>Hydration baseline: ${fixed(report.hydration, 1)} L/day</li>
          <li>Fiber target: ${fixed(report.fiberGoal, 0)} g/day</li>
        </ul>
      </section>

      <section class="list-block">
        <h4>Glucose Goals</h4>
        <ul>
          <li>Fasting glucose: ${report.glucoseTargets.fasting}</li>
          <li>Post-meal glucose: ${report.glucoseTargets.postMeal}</li>
          <li>A1C target: ${report.glucoseTargets.a1c}</li>
        </ul>
      </section>

      <section class="list-block">
        <h4>Cholesterol Goals</h4>
        <ul>
          <li>Total cholesterol: ${report.cholesterolTargets.total}</li>
          <li>LDL: ${report.cholesterolTargets.ldl}</li>
          <li>HDL: ${report.cholesterolTargets.hdl}</li>
          <li>Triglycerides: ${report.cholesterolTargets.triglycerides}</li>
        </ul>
      </section>

      <section class="list-block">
        <h4>Other Data</h4>
        <ul>
          <li>Blood pressure: ${report.otherTargets.bloodPressure}</li>
          <li>Resting heart rate: ${report.otherTargets.restingHeartRate}</li>
          <li>Sleep target: ${report.otherTargets.sleep}</li>
        </ul>
      </section>
    </div>

    <p class="meta-line">Profile used: ${report.age} years old, ${titleCase(
      report.sex
    )}, ${fixed(report.weightKg, 1)} kg, ${fixed(report.heightCm, 1)} cm. Input system: ${
      report.unitSystem === "metric" ? "Metric (kg / cm)" : "Imperial (lb / in)"
    }.</p>
  `;
}

function buildMealPlan(diet, mealsPerDay, calories, restrictions) {
  const template = DIET_TEMPLATES[diet] || DIET_TEMPLATES.regular;
  const distribution =
    {
      3: [0.32, 0.34, 0.34],
      4: [0.27, 0.29, 0.29, 0.15],
      5: [0.24, 0.26, 0.24, 0.14, 0.12]
    }[mealsPerDay] || [0.32, 0.34, 0.34];

  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const week = dayNames.map((dayName, dayIndex) => {
    const meals = Array.from({ length: mealsPerDay }, (_, mealIndex) => {
      const slot = template[(dayIndex + mealIndex) % template.length];
      return {
        title: slot.title,
        description: slot.description,
        calories: Math.round(calories * distribution[mealIndex])
      };
    });

    const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
    return { day: dayName, meals, totalCalories };
  });

  const notes = restrictions
    .map((restriction) => RESTRICTION_NOTES[restriction])
    .filter(Boolean);

  return { week, notes };
}

function buildWorkout(goal, equipment) {
  const goalWorkouts = WORKOUT_TEMPLATES[goal] || WORKOUT_TEMPLATES.build;
  return goalWorkouts[equipment] || goalWorkouts.bodyweight;
}

function buildMonthlyWorkout(goal, equipment) {
  const weeklyTemplate = buildWorkout(goal, equipment);
  const weeklyProgressions = [
    "Week 1 foundation: keep 1-2 reps in reserve and lock in technique.",
    "Week 2 overload: add a small load increase or one set on primary moves.",
    "Week 3 intensity: use harder variations and maintain controlled tempo.",
    "Week 4 consolidation: reduce total volume by about 25% and focus on recovery."
  ];

  return weeklyProgressions.map((focus, weekIndex) => {
    const dayPlan = weeklyTemplate.map((day) => {
      const weekTag =
        weekIndex === 0
          ? "Baseline effort"
          : weekIndex === 1
            ? "Progressive overload"
            : weekIndex === 2
              ? "Peak intensity"
              : "Deload focus";

      const items = day.items.map((item) => `${item} (${weekTag})`);
      return { day: day.day, items };
    });

    return {
      week: weekIndex + 1,
      focus,
      recoveryNote:
        weekIndex === 3
          ? "Prioritize sleep, mobility, and easy cardio on rest days."
          : "Use 2 rest/recovery days for walking, mobility, and stretching.",
      days: dayPlan
    };
  });
}

function buildPlan(report, options) {
  const goal = GOAL_CONFIG[options.goal];
  const targetCalories = clamp(Math.round(report.tdee + goal.calorieDelta), 1200, 4600);

  const goalBmi = adjustedGoalBmi(options.goal, report.bmi);
  const goalWeightKg = goalBmi * report.heightM * report.heightM;

  const calorieDeficit = Math.abs(goal.calorieDelta);
  const weeklyShift = goal.weeklyChange;
  const distanceKg = Math.abs(goalWeightKg - report.weightKg);
  const estimatedWeeks = Math.max(2, Math.round(distanceKg / weeklyShift));

  const carbsGrams = Math.round((targetCalories * (goal.macros.carbs / 100)) / 4);
  const proteinGrams = Math.round((targetCalories * (goal.macros.protein / 100)) / 4);
  const fatGrams = Math.round((targetCalories * (goal.macros.fat / 100)) / 9);

  const mealPlan = buildMealPlan(
    options.diet,
    options.mealsPerDay,
    targetCalories,
    options.restrictions
  );

  const workoutMonth = buildMonthlyWorkout(options.goal, options.equipment);

  return {
    goalKey: options.goal,
    goalLabel: goal.label,
    dietLabel: titleCase(options.diet),
    equipmentLabel: options.equipment === "gym" ? "Gym Equipment" : "Bodyweight",
    restrictions: options.restrictions,
    goalBmi,
    goalWeightKg,
    targetCalories,
    calorieAdjustment: goal.calorieDelta,
    calorieDeficit,
    estimatedWeeks,
    macroSplit: goal.macros,
    carbsGrams,
    proteinGrams,
    fatGrams,
    mealPlan,
    workoutMonth
  };
}

function renderMealPlan(plan) {
  dom.mealContent.className = "";

  const dayCards = plan.mealPlan.week
    .map(
      (dayPlan) => `
        <article class="stack-card">
          <header>
            <h4>${dayPlan.day}</h4>
            <strong>${integer(dayPlan.totalCalories)} kcal</strong>
          </header>
          <ul>
            ${dayPlan.meals
              .map(
                (meal) =>
                  `<li><strong>${meal.title}</strong> (${integer(meal.calories)} kcal): ${meal.description}</li>`
              )
              .join("")}
          </ul>
        </article>
      `
    )
    .join("");

  const restrictionSection =
    plan.mealPlan.notes.length > 0
      ? `
        <section class="list-block">
          <h4>Restriction Adjustments</h4>
          <ul>
            ${plan.mealPlan.notes.map((note) => `<li>${note}</li>`).join("")}
          </ul>
        </section>
      `
      : "";

  dom.mealContent.innerHTML = `
    <div class="plan-meta">
      <span class="meta-pill">Goal: ${plan.goalLabel}</span>
      <span class="meta-pill">Diet: ${plan.dietLabel}</span>
      <span class="meta-pill">Calories: ${integer(plan.targetCalories)} kcal/day</span>
      <span class="meta-pill">Duration: 7 days</span>
      <span class="meta-pill">Macros: C ${plan.macroSplit.carbs}% / P ${plan.macroSplit.protein}% / F ${plan.macroSplit.fat}%</span>
    </div>

    <div class="stack">${dayCards}</div>

    <section class="list-block">
      <h4>Macro Targets</h4>
      <ul>
        <li>Carbs: ${integer(plan.carbsGrams)} g/day</li>
        <li>Protein: ${integer(plan.proteinGrams)} g/day</li>
        <li>Fat: ${integer(plan.fatGrams)} g/day</li>
      </ul>
    </section>

    ${restrictionSection}
  `;
}

function renderWorkout(plan) {
  dom.workoutContent.className = "";

  const month = plan.workoutMonth
    .map(
      (weekPlan) => `
        <article class="stack-card">
          <header>
            <h4>Week ${weekPlan.week}</h4>
            <strong>${plan.equipmentLabel}</strong>
          </header>
          <p>${weekPlan.focus}</p>
          <div class="list-grid">
            ${weekPlan.days
              .map(
                (day) => `
                  <section class="list-block">
                    <h4>${day.day}</h4>
                    <ul>
                      ${day.items.map((item) => `<li>${item}</li>`).join("")}
                    </ul>
                  </section>
                `
              )
              .join("")}
          </div>
          <p class="meta-line">${weekPlan.recoveryNote}</p>
        </article>
      `
    )
    .join("");

  dom.workoutContent.innerHTML = `
    <div class="plan-meta">
      <span class="meta-pill">Goal Track: ${plan.goalLabel}</span>
      <span class="meta-pill">Mode: ${plan.equipmentLabel}</span>
      <span class="meta-pill">Program: 4 weeks (month 1)</span>
      <span class="meta-pill">Estimated timeline: ${integer(plan.estimatedWeeks)} weeks total</span>
      <span class="meta-pill">Goal BMI: ${fixed(plan.goalBmi, 1)}</span>
    </div>

    <div class="stack">${month}</div>
  `;
}

function getJsPdfClass() {
  return window.jspdf && window.jspdf.jsPDF ? window.jspdf.jsPDF : null;
}

function savePdf(filename, title, sections) {
  const JsPdf = getJsPdfClass();
  if (!JsPdf) {
    alert("PDF library is not loaded yet. Please refresh and try again.");
    return;
  }

  const doc = new JsPdf({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 42;
  const lineHeight = 15;
  let y = 56;

  function ensureSpace(space) {
    if (y + space <= pageHeight - margin) {
      return;
    }
    doc.addPage();
    y = margin;
  }

  function writeParagraph(text) {
    const lines = doc.splitTextToSize(String(text), pageWidth - margin * 2);
    ensureSpace(lines.length * lineHeight + 4);
    doc.text(lines, margin, y);
    y += lines.length * lineHeight + 2;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(title, margin, y);
  y += 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y);
  y += 24;

  sections.forEach((section) => {
    ensureSpace(22);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(section.heading, margin, y);
    y += 18;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    section.lines.forEach((line) => writeParagraph(line));
    y += 8;
  });

  doc.save(filename);
}

function reportSections(report) {
  return [
    {
      heading: "Profile",
      lines: [
        `Age: ${report.age}`,
        `Sex: ${titleCase(report.sex)}`,
        `Weight: ${fixed(report.weightKg, 1)} kg`,
        `Height: ${fixed(report.heightCm, 1)} cm`
      ]
    },
    {
      heading: "Body Metrics",
      lines: [
        `Current BMI: ${fixed(report.bmi, 1)} (${report.bmiCategory})`,
        `Suggested Goal BMI: ${fixed(report.suggestedGoalBmi, 1)}`,
        `Healthy Weight Range: ${fixed(report.healthyWeightLow, 1)} - ${fixed(report.healthyWeightHigh, 1)} kg`,
        `Estimated BMR: ${integer(report.bmr)} kcal/day`,
        `Estimated TDEE: ${integer(report.tdee)} kcal/day`
      ]
    },
    {
      heading: "Clinical Targets",
      lines: [
        `Fasting Glucose: ${report.glucoseTargets.fasting}`,
        `Post-meal Glucose: ${report.glucoseTargets.postMeal}`,
        `A1C: ${report.glucoseTargets.a1c}`,
        `Total Cholesterol: ${report.cholesterolTargets.total}`,
        `LDL: ${report.cholesterolTargets.ldl}`,
        `HDL: ${report.cholesterolTargets.hdl}`,
        `Triglycerides: ${report.cholesterolTargets.triglycerides}`,
        `Blood Pressure: ${report.otherTargets.bloodPressure}`,
        `Resting Heart Rate: ${report.otherTargets.restingHeartRate}`
      ]
    }
  ];
}

function mealSections(plan) {
  const weeklyMealLines = plan.mealPlan.week.flatMap((dayPlan) => [
    `${dayPlan.day} (${integer(dayPlan.totalCalories)} kcal total)`,
    ...dayPlan.meals.map(
      (meal) => `- ${meal.title} (${integer(meal.calories)} kcal): ${meal.description}`
    )
  ]);

  return [
    {
      heading: "Meal Strategy",
      lines: [
        `Goal: ${plan.goalLabel}`,
        `Diet: ${plan.dietLabel}`,
        "Duration: 7-day meal plan",
        `Daily Calories: ${integer(plan.targetCalories)} kcal`,
        `Macro Split: C ${plan.macroSplit.carbs}% | P ${plan.macroSplit.protein}% | F ${plan.macroSplit.fat}%`,
        `Macro Targets: Carbs ${integer(plan.carbsGrams)} g | Protein ${integer(plan.proteinGrams)} g | Fat ${integer(plan.fatGrams)} g`
      ]
    },
    {
      heading: "7-Day Meal Plan",
      lines: weeklyMealLines
    },
    {
      heading: "Restriction Notes",
      lines:
        plan.mealPlan.notes.length > 0
          ? plan.mealPlan.notes
          : ["No additional dietary restrictions selected."]
    }
  ];
}

function workoutSections(plan) {
  const monthLines = plan.workoutMonth.map((weekPlan) => ({
    heading: `Week ${weekPlan.week}`,
    lines: [
      `Focus: ${weekPlan.focus}`,
      ...weekPlan.days.flatMap((day) => [day.day, ...day.items.map((item) => `- ${item}`)]),
      `Recovery note: ${weekPlan.recoveryNote}`
    ]
  }));

  return [
    {
      heading: "Training Strategy",
      lines: [
        `Goal: ${plan.goalLabel}`,
        `Workout Mode: ${plan.equipmentLabel}`,
        "Program: 4-week workout block",
        `Goal BMI Target: ${fixed(plan.goalBmi, 1)}`,
        `Estimated Timeline: ${integer(plan.estimatedWeeks)} weeks`
      ]
    },
    ...monthLines
  ];
}

function updateExportButtons() {
  dom.downloadReport.disabled = !state.report;
  dom.downloadMeal.disabled = !state.plan;
  dom.downloadWorkout.disabled = !state.plan;
  dom.downloadAll.disabled = !(state.report && state.plan);
}

function handleHealthSubmit(event) {
  event.preventDefault();

  const profile = {
    age: Number(dom.age.value),
    sex: dom.sex.value,
    weight: Number(dom.weight.value),
    height: Number(dom.height.value),
    unitSystem: resolveUnitSystem(),
    activity: dom.activity.value
  };

  const validationError = validateProfile(profile);
  if (validationError) {
    setFeedback(dom.healthFeedback, validationError, "error");
    return;
  }

  const report = analyzeProfile(profile);
  state.report = report;

  renderReport(report);
  resetPlanOutputs();

  dom.goalPanel.hidden = false;
  dom.goalPanel.scrollIntoView({ behavior: "smooth", block: "start" });

  setFeedback(dom.healthFeedback, "Profile analyzed. Continue to Step 2 to generate your plan.", "success");
  updateExportButtons();
}

function handlePlanSubmit(event) {
  event.preventDefault();

  if (!state.report) {
    setFeedback(dom.planFeedback, "Run Step 1 first to create your health report.", "error");
    return;
  }

  const selectedEquipment = document.querySelector('input[name="equipment"]:checked');
  const restrictions = collectRestrictions();

  const options = {
    goal: dom.goal.value,
    diet: dom.diet.value,
    mealsPerDay: Number(dom.mealsPerDay.value),
    restrictions,
    equipment: selectedEquipment ? selectedEquipment.value : "bodyweight"
  };

  const plan = buildPlan(state.report, options);
  state.plan = plan;

  renderMealPlan(plan);
  renderWorkout(plan);

  setFeedback(dom.planFeedback, "Plan generated. You can now download each section as PDF.", "success");
  updateExportButtons();
}

function bindPdfActions() {
  dom.downloadReport.addEventListener("click", () => {
    if (!state.report) return;
    savePdf("fitstatshub-health-report.pdf", "FitStatsHub Health Report", reportSections(state.report));
  });

  dom.downloadMeal.addEventListener("click", () => {
    if (!state.plan) return;
    savePdf("fitstatshub-meal-plan.pdf", "FitStatsHub Meal Plan", mealSections(state.plan));
  });

  dom.downloadWorkout.addEventListener("click", () => {
    if (!state.plan) return;
    savePdf(
      "fitstatshub-workout-routine.pdf",
      "FitStatsHub Workout Routine",
      workoutSections(state.plan)
    );
  });

  dom.downloadAll.addEventListener("click", () => {
    if (!state.report || !state.plan) return;

    const sections = [
      ...reportSections(state.report),
      ...mealSections(state.plan),
      ...workoutSections(state.plan)
    ];

    savePdf("fitstatshub-complete-plan.pdf", "FitStatsHub Complete Health Plan", sections);
  });
}

function initialize() {
  if (!dom.healthForm || !dom.planForm) {
    return;
  }

  syncUnitHints();
  if (dom.unitSystem) {
    dom.unitSystem.addEventListener("change", syncUnitHints);
  }
  if (dom.weightUnitLegacy) {
    dom.weightUnitLegacy.addEventListener("change", syncUnitHints);
  }
  if (dom.heightUnitLegacy) {
    dom.heightUnitLegacy.addEventListener("change", syncUnitHints);
  }

  dom.healthForm.addEventListener("submit", handleHealthSubmit);
  dom.planForm.addEventListener("submit", handlePlanSubmit);

  bindPdfActions();
  updateExportButtons();
}

initialize();
