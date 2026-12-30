/* =====================================================================
   SAMPLE SESSIONS — one real training session from each program.
   Shows on each program page under "Sample session" so buyers can
   see what is inside before they buy.

   The "for:" name must match the program name in content.js exactly.
   To hide a program sample, delete its whole { ... }, block.

   Each exercise:  { l: "label", n: "Exercise name", note: "small orange note",
                     sub: true (indented, paired with the lift above),
                     s: [ sets, "reps", "next column", ... ] }   (matches "cols")
   ===================================================================== */

window.SAMPLES = [

  {
    for: "SIZE",
    day: "1", kicker: "Phase 1 · Week 1",
    cols: ["Sets", "Reps", "Tempo"],
    ex: [
      { l: "1", n: "BB Bench Press", s: [4, "8", "3-1-0"] },
      { l: "2", n: "Incline DB Press", s: [3, "10", "3-0-1"] },
      { l: "3A", n: "SA DB OH Press", s: [3, "10", "2-0-1"] },
      { l: "3B", n: "Cable Lateral Raise", s: [3, "15", "2-0-1"] },
      { l: "4", n: "Weighted Dips", s: [3, "8", "Grip & Rip"] },
      { l: "5A", n: "Rope Tricep Pushdown", s: [3, "12", "2-0-1"] },
      { l: "5B", n: "DB Skull Crusher", s: [3, "12", "3-0-0"] },
    ],
  },

  {
    for: "Big 6",
    day: "1", kicker: "Week 1 · Push · Bench Press",
    cols: ["Sets", "Reps", "Notes"],
    ex: [
      { l: "1", n: "Bench Press", s: [4, "5,  5,  5,  AMRAP", "WUP"] },
      { sub: true, n: "Incline DB Curls", s: [3, "8 EA", ""] },
      { l: "2", n: "Weighted Dips", s: [3, "6", ""] },
      { sub: true, n: "Seated DB Lateral Raise", s: [3, "10", ""] },
      { l: "3", n: "DB Low Incline Bench", s: [4, "10", ""] },
      { sub: true, n: "BB Upright Row", s: [4, "6", ""] },
      { sub: true, n: "EZ Bar Skullcrushers", s: [4, "12", ""] },
    ],
  },

  {
    for: "Summer Arc",
    day: "4", kicker: "Week 1 · Lower Hypertrophy",
    cols: ["Sets", "Reps", "Tempo", "RPE / Load"],
    ex: [
      { l: "A1", n: "Leg Extension", s: [3, "8-12", "3-0-1", "Light to Moderate"] },
      { l: "A2", n: "Leg Curl", s: [3, "8-12", "3-0-1", "Light to Moderate"] },
      { l: "B1", n: "Leg Press", s: [5, "12,  12,  10,  10,  8", "3-0-1", "Light to Heavy"] },
      { l: "C1", n: "Standing Calf Raise", s: [4, "12-15", "2-2-1", "Light to Moderate"] },
      { l: "C2", n: "Walking Lunge", s: [3, "50 (25ea)", "N/A", "Body Weight"] },
      { l: "D1", n: "Hanging Leg Raise", s: [3, "12-15", "N/A", "Body Weight"] },
      { l: "D2", n: "Cable Core Rotations", s: [3, "10ea", "N/A", "Light to Moderate"] },
    ],
  },

  {
    for: "Foundational Strength",
    day: "1", kicker: "Week 1 · Upper Body · Bench",
    cols: ["Sets", "Reps", "Intensity"],
    ex: [
      { l: "A1", n: "Bench Press", s: [4, "6", "65,  70,  75,  80%"] },
      { l: "B1", n: "Barbell Bent Row", s: [3, "10", "RPE 6-7"] },
      { l: "B2", n: "Incline Rear Delt", s: [3, "15", "RPE 6-7"] },
      { l: "C1", n: "DB Incline Press", s: [3, "10", "RPE 6-7"] },
      { l: "C2", n: "Lat Pulldown", s: [3, "10", "RPE 6-7"] },
      { l: "D1", n: "DB Shoulder Press", s: [3, "10", "RPE 6-7"] },
      { l: "D2", n: "Cable Row", s: [3, "10", "RPE 6-7"] },
    ],
  },

  {
    for: "Season of Strength",
    day: "1", kicker: "Phase 1 · Week 1 · Upper Body Push",
    cols: ["Sets", "Reps", "Tempo"],
    ex: [
      { l: "1", n: "Bench Press", note: "Plus 1 warm-up set of 5", s: [4, "6", "4-0-1"] },
      { l: "2", n: "DB Incline Bench Press", s: [3, "8", "3-0-1"] },
      { l: "3", n: "Tricep Dips", s: [3, "8", ""] },
      { l: "4A", n: "DB Shoulder Press", s: [3, "8", "3-0-1"] },
      { l: "4B", n: "Cable Face Pulls", s: [3, "12", ""] },
      { l: "5A", n: "Close Grip Bench Press", s: [3, "10", ""] },
      { l: "5B", n: "DB Lateral Raises", s: [3, "12", ""] },
      { l: "6", n: "Tricep Rope Pushdowns", s: [5, "10", ""] },
    ],
  },

];
