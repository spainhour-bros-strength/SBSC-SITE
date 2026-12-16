/* =====================================================================
   SAMPLE SESSIONS — one real training day from each program.
   Shows on each program's page under "Sample session" so buyers can
   see what's inside before they buy.

   The "for:" name must match the program's name in content.js exactly.
   To hide a program's sample, delete its whole { ... }, block.

   Each exercise:  { l: "label", n: "Exercise name", note: "small orange note",
                     sub: true (indented, paired with the lift above),
                     w: [ week 1, week 2, ... ] }
   Each week:      [ sets, "reps", "next column", ... ]  (matches "cols")
   Use null for a week where the exercise isn't done.
   ===================================================================== */

window.SAMPLES = [

  {
    for: "SIZE",
    day: "1", kicker: "Phase 1 · Weeks 1–3",
    weeks: ["Week 1", "Week 2", "Week 3"],
    cols: ["Sets", "Reps", "Tempo"],
    ex: [
      { l: "1",  n: "BB Bench Press",       w: [[4, "8", "3-1-0"], [4, "6", "3-1-0"], [4, "5", "2-1-0"]] },
      { l: "2",  n: "Incline DB Press",     w: [[3, "10", "3-0-1"], [3, "10", "3-0-1"], [3, "8", "3-0-1"]] },
      { l: "3A", n: "SA DB OH Press",       w: [[3, "10", "2-0-1"], [3, "10", "2-0-1"], [3, "8", "2-0-1"]] },
      { l: "3B", n: "Cable Lateral Raise",  w: [[3, "15", "2-0-1"], [3, "15", "2-0-1"], [3, "12", "2-0-1"]] },
      { l: "4",  n: "Weighted Dips",        w: [[3, "8", "Grip & Rip"], [3, "8", "Grip & Rip"], [3, "10", "Grip & Rip"]] },
      { l: "5A", n: "Rope Tricep Pushdown", w: [[3, "12", "2-0-1"], [3, "12", "2-0-1"], [3, "12", "Drop Set"]] },
      { l: "5B", n: "DB Skull Crusher",     w: [[3, "12", "3-0-0"], [3, "12", "3-0-0"], [3, "10", "3-0-0"]] },
    ],
  },

  {
    for: "Big 6",
    day: "1", kicker: "Weeks 1–3 · Push · Bench Press",
    weeks: ["Week 1", "Week 2", "Week 3"],
    cols: ["Sets", "Reps", "Notes"],
    ex: [
      { l: "1", n: "Bench Press", w: [[4, "5, 5, 5, AMRAP", "WUP"], [4, "2+2", "WUP · Clusters · 20 sec rest"], [5, "5, 5, 4, 4, AMRAP", "WUP"]] },
      { sub: true, n: "DB Curls", note: "Wk 1: Incline DB Curls · Wk 2–3: DB Hammer Curls", w: [[3, "8 EA", ""], [3, "12", ""], [3, "12", ""]] },
      { l: "2", n: "Weighted Dips", w: [[3, "6", ""], [3, "6", ""], [3, "6", ""]] },
      { sub: true, n: "Seated DB Lateral Raise", w: [[3, "10", ""], [3, "10", ""], [3, "10", ""]] },
      { l: "3", n: "DB Low Incline Bench", w: [[4, "10", ""], [4, "8", ""], [4, "8", ""]] },
      { sub: true, n: "BB Upright Row", w: [[4, "6", ""], [4, "6", ""], [4, "6", ""]] },
      { sub: true, n: "EZ Bar Skullcrushers", w: [[4, "12", ""], [4, "12", ""], [4, "12", ""]] },
    ],
  },

  {
    for: "Summer Arc",
    day: "4", kicker: "Weeks 1–4 · Lower Hypertrophy",
    weeks: ["Week 1", "Week 2", "Week 3", "Week 4"],
    cols: ["Sets", "Reps", "Tempo", "RPE / Load"],
    ex: [
      { l: "A1", n: "Leg Extension", w: [[3, "8-12", "3-0-1", "Light to Moderate"], [3, "8-12", "3-0-1", "Light to Moderate"], [3, "8-12", "3-0-1", "Moderate"], [3, "8-12", "3-0-1", "Heavy"]] },
      { l: "A2", n: "Leg Curl", w: [[3, "8-12", "3-0-1", "Light to Moderate"], [3, "8-12", "3-0-1", "Light to Moderate"], [3, "8-12", "3-0-1", "Moderate"], [3, "8-12", "3-0-1", "Heavy"]] },
      { l: "B1", n: "Leg Press", w: [[5, "12, 12, 10, 10, 8", "3-0-1", "Light to Heavy"], [5, "12, 12, 10, 10, 8", "3-0-1", "Light to Heavy"], [5, "12, 12, 10, 8, 8", "3-0-1", "Light to Heavy (Work Up)"], [5, "12, 12, 10, 8, 8", "3-0-1", "Light to Heavy (Work Up)"]] },
      { l: "C1", n: "Standing Calf Raise", w: [[4, "12-15", "2-2-1", "Light to Moderate"], [4, "12-15", "2-2-1", "Light to Moderate"], [4, "12-15", "2-2-1", "Moderate"], [4, "12-15", "2-2-1", "Heavy"]] },
      { l: "C2", n: "Walking Lunge", w: [[3, "50 (25ea)", "N/A", "Body Weight"], [3, "50 (25ea)", "N/A", "Body Weight"], [3, "50 (25ea)", "N/A", "Body Weight"], [3, "50 (25ea)", "N/A", "Body Weight"]] },
      { l: "D1", n: "Hanging Leg Raise", w: [[3, "12-15", "N/A", "Body Weight"], [3, "12-15", "N/A", "Body Weight"], [3, "12-15", "N/A", "Body Weight"], [3, "12-15", "N/A", "Body Weight"]] },
      { l: "D2", n: "Cable Core Rotations", w: [[3, "10ea", "N/A", "Light to Moderate"], [3, "10ea", "N/A", "Light to Moderate"], [3, "10ea", "N/A", "Moderate"], [3, "10ea", "N/A", "Heavy"]] },
    ],
  },

  {
    for: "Foundational Strength",
    day: "1", kicker: "Weeks 1–4 · Upper Body · Bench",
    weeks: ["Week 1", "Week 2", "Week 3", "Week 4"],
    cols: ["Sets", "Reps", "Intensity"],
    ex: [
      { l: "A1", n: "Bench Press", w: [[4, "6", "65, 70, 75, 80%"], [4, "5", "75, 80, 85, 87.5%"], [4, "4", "87.5, 87.5, 90, 90%"], [4, "2", "90, 93, 95, 95%"]] },
      { l: "B1", n: "Barbell Bent Row",  w: [[3, "10", "RPE 6-7"], [3, "10", "RPE 7-8"], [3, "8", "RPE 8-9"], [3, "6", "RPE 9-9.5"]] },
      { l: "B2", n: "Incline Rear Delt", w: [[3, "15", "RPE 6-7"], [3, "15", "RPE 7-8"], [3, "15", "RPE 8-9"], [3, "15", "RPE 9-9.5"]] },
      { l: "C1", n: "DB Incline Press",  w: [[3, "10", "RPE 6-7"], [3, "8", "RPE 7-8"], [3, "8", "RPE 8-9"], [3, "6", "RPE 9-9.5"]] },
      { l: "C2", n: "Lat Pulldown",      w: [[3, "10", "RPE 6-7"], [3, "10", "RPE 7-8"], [3, "8", "RPE 8-9"], [3, "8", "RPE 9-9.5"]] },
      { l: "D1", n: "DB Shoulder Press", w: [[3, "10", "RPE 6-7"], [3, "8", "RPE 7-8"], [3, "8", "RPE 8-9"], [3, "6", "RPE 9-9.5"]] },
      { l: "D2", n: "Cable Row",         w: [[3, "10", "RPE 6-7"], [3, "10", "RPE 7-8"], [3, "8", "RPE 8-9"], [3, "8", "RPE 9-9.5"]] },
    ],
  },

];
