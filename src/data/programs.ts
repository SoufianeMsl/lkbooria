export type Exercise = {
  name: string;
  sets: string;
  muscles: string;
  video: string;
};

export type Day = {
  day: string;
  icon: string;
  exercises: Exercise[];
};

export type Program = {
  title: string;
  desc: string;
  days: string[];
  benefits: string[];
  exerciseKey: string;
};

const yt = (q: string) =>
  "https://www.youtube.com/results?search_query=" + encodeURIComponent(q + " exercise tutorial");

export const exerciseData: Record<string, Day[]> = {
  full_body_3x: [
    {
      day: "Full Body A / B / C",
      icon: "Repeat",
      exercises: [
        { name: "Barbell Squat", sets: "4×6–8", muscles: "Quads · Glutes · Lower Back", video: yt("barbell squat") },
        { name: "Bench Press", sets: "4×6–8", muscles: "Chest · Front Delts · Triceps", video: yt("bench press") },
        { name: "Barbell Row", sets: "4×8", muscles: "Back · Traps · Biceps", video: yt("barbell row") },
        { name: "Military Press", sets: "3×8–10", muscles: "Shoulders · Triceps", video: yt("overhead press") },
        { name: "Barbell Curl", sets: "3×10–12", muscles: "Biceps", video: yt("barbell curl") },
        { name: "Plank", sets: "3×30–45s", muscles: "Core · Abs", video: yt("plank") },
      ],
    },
  ],
  upper_lower_full_3d: [
    {
      day: "Upper Body",
      icon: "ArrowUp",
      exercises: [
        { name: "Bench Press", sets: "4×6–8", muscles: "Chest · Front Delts · Triceps", video: yt("bench press") },
        { name: "Barbell Row / T-Bar Row", sets: "4×6–8", muscles: "Back · Biceps", video: yt("barbell row") },
        { name: "Military Press", sets: "3×6–10", muscles: "Shoulders", video: yt("overhead press") },
        { name: "Pull-ups / Lat Pulldown", sets: "3×6–10", muscles: "Lats · Biceps", video: yt("pull up") },
        { name: "Dumbbell Curl", sets: "3×10–12", muscles: "Biceps", video: yt("dumbbell curl") },
        { name: "Triceps Cable Extension", sets: "3×10–12", muscles: "Triceps", video: yt("triceps pushdown") },
      ],
    },
    {
      day: "Lower Body",
      icon: "ArrowDown",
      exercises: [
        { name: "Squat / Leg Press", sets: "4×6–8", muscles: "Quads · Glutes", video: yt("barbell squat") },
        { name: "Romanian Deadlift", sets: "3×6–10", muscles: "Hamstrings · Glutes · Lower Back", video: yt("romanian deadlift") },
        { name: "Bulgarian Split Squat", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("bulgarian split squat") },
        { name: "Lying Leg Curl", sets: "3×10–12", muscles: "Hamstrings", video: yt("lying leg curl") },
        { name: "Standing Calf Raise", sets: "4×12–15", muscles: "Calves", video: yt("calf raise") },
        { name: "Plank", sets: "3×45–60s", muscles: "Core · Abs", video: yt("plank") },
      ],
    },
    {
      day: "Full Body",
      icon: "Scan",
      exercises: [
        { name: "Goblet Squat", sets: "3×10", muscles: "Quads · Glutes", video: yt("goblet squat") },
        { name: "Bench Press", sets: "3×10", muscles: "Chest · Triceps", video: yt("bench press") },
        { name: "Seated Cable Row", sets: "3×10", muscles: "Back · Biceps", video: yt("seated cable row") },
        { name: "Dumbbell Military Press", sets: "3×12", muscles: "Shoulders", video: yt("dumbbell overhead press") },
        { name: "Bulgarian Split Squat", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("bulgarian split squat") },
      ],
    },
  ],
  upper_lower_4d: [
    {
      day: "Upper A — Push",
      icon: "ArrowUp",
      exercises: [
        { name: "Bench Press", sets: "4×6–8", muscles: "Chest · Triceps", video: yt("bench press") },
        { name: "Military Press", sets: "3×8", muscles: "Shoulders · Triceps", video: yt("overhead press") },
        { name: "Dips", sets: "3×8", muscles: "Chest · Triceps", video: yt("dips") },
        { name: "Lateral Raise", sets: "3×12", muscles: "Side Delts", video: yt("lateral raise") },
        { name: "Barbell Curl", sets: "3×10", muscles: "Biceps", video: yt("barbell curl") },
        { name: "Skull Crusher", sets: "3×10", muscles: "Triceps", video: yt("skull crusher") },
      ],
    },
    {
      day: "Lower A",
      icon: "ArrowDown",
      exercises: [
        { name: "Squat", sets: "4×6", muscles: "Quads · Glutes", video: yt("barbell squat") },
        { name: "Romanian Deadlift", sets: "4×8", muscles: "Hamstrings · Glutes", video: yt("romanian deadlift") },
        { name: "Leg Press", sets: "3×10", muscles: "Quads · Glutes", video: yt("leg press") },
        { name: "Leg Curl", sets: "3×12", muscles: "Hamstrings", video: yt("leg curl") },
        { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
      ],
    },
    {
      day: "Upper B — Pull",
      icon: "ArrowUp",
      exercises: [
        { name: "Pull-ups", sets: "4×6–8", muscles: "Lats · Biceps", video: yt("pull up") },
        { name: "Barbell Row", sets: "4×8", muscles: "Back · Biceps", video: yt("barbell row") },
        { name: "Cable Pulldown", sets: "3×10", muscles: "Lats", video: yt("lat pulldown") },
        { name: "Face Pull", sets: "3×12", muscles: "Rear Delts", video: yt("face pull") },
        { name: "Incline DB Curl", sets: "3×10", muscles: "Biceps", video: yt("incline dumbbell curl") },
        { name: "Triceps Cable Ext.", sets: "3×12", muscles: "Triceps", video: yt("triceps pushdown") },
      ],
    },
    {
      day: "Lower B",
      icon: "ArrowDown",
      exercises: [
        { name: "Front Squat", sets: "3×8", muscles: "Quads · Core", video: yt("front squat") },
        { name: "Forward Lunge", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("forward lunge") },
        { name: "Hip Thrust", sets: "3×10", muscles: "Glutes", video: yt("hip thrust") },
        { name: "Leg Extension", sets: "3×12", muscles: "Quads", video: yt("leg extension") },
        { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
      ],
    },
  ],
  ppl_full_4d: [
    { day: "Push", icon: "Dumbbell", exercises: [
      { name: "Bench Press", sets: "4×6–8", muscles: "Chest · Triceps", video: yt("bench press") },
      { name: "Incline DB Press", sets: "3×8–10", muscles: "Upper Chest", video: yt("incline dumbbell press") },
      { name: "Military Press", sets: "3×8", muscles: "Shoulders", video: yt("overhead press") },
      { name: "Dips", sets: "3×10", muscles: "Chest · Triceps", video: yt("dips") },
      { name: "Crunch", sets: "3×15", muscles: "Abs", video: yt("crunch") },
    ]},
    { day: "Pull", icon: "ArrowLeft", exercises: [
      { name: "Deadlift", sets: "4×5–6", muscles: "Back · Glutes · Hamstrings", video: yt("deadlift") },
      { name: "Supinated Pull-ups", sets: "4×8", muscles: "Lats · Biceps", video: yt("pull up supinated") },
      { name: "One-Arm DB Row", sets: "3×10", muscles: "Back · Biceps", video: yt("dumbbell row") },
      { name: "EZ Bar Curl", sets: "3×12", muscles: "Biceps", video: yt("ez bar curl") },
      { name: "Face Pull", sets: "3×12", muscles: "Rear Delts", video: yt("face pull") },
    ]},
    { day: "Legs", icon: "Footprints", exercises: [
      { name: "Squat", sets: "4×6–8", muscles: "Quads · Glutes", video: yt("squat") },
      { name: "Lunge", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("lunge") },
      { name: "Romanian Deadlift", sets: "3×8", muscles: "Hamstrings · Glutes", video: yt("romanian deadlift") },
      { name: "Leg Curl", sets: "3×12", muscles: "Hamstrings", video: yt("leg curl") },
      { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
    ]},
    { day: "Full Body", icon: "Scan", exercises: [
      { name: "Goblet Squat", sets: "3×10", muscles: "Quads · Glutes", video: yt("goblet squat") },
      { name: "Bench Press", sets: "3×10", muscles: "Chest · Triceps", video: yt("bench press") },
      { name: "Seated Cable Row", sets: "3×10", muscles: "Back · Biceps", video: yt("cable row") },
      { name: "DB Military Press", sets: "3×12", muscles: "Shoulders", video: yt("dumbbell press") },
      { name: "Bulgarian Split Squat", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("bulgarian split squat") },
    ]},
  ],
  arnold_full_4d: [
    { day: "Arnold A — Chest & Back", icon: "Circle", exercises: [
      { name: "Bench Press", sets: "4×6–8", muscles: "Chest · Triceps", video: yt("bench press") },
      { name: "Barbell Row", sets: "4×8", muscles: "Back · Biceps", video: yt("barbell row") },
      { name: "Incline DB Press", sets: "3×8", muscles: "Upper Chest", video: yt("incline dumbbell press") },
      { name: "Wide-Grip Lat Pulldown", sets: "3×8", muscles: "Lats", video: yt("lat pulldown") },
      { name: "Cable Fly", sets: "3×12", muscles: "Chest", video: yt("cable fly") },
    ]},
    { day: "Arnold B — Shoulders & Arms", icon: "MoveVertical", exercises: [
      { name: "Military Press", sets: "4×6–8", muscles: "Shoulders", video: yt("overhead press") },
      { name: "Barbell Curl", sets: "4×8–10", muscles: "Biceps", video: yt("barbell curl") },
      { name: "Lateral Raise", sets: "3×12", muscles: "Side Delts", video: yt("lateral raise") },
      { name: "Skull Crusher", sets: "3×10", muscles: "Triceps", video: yt("skull crusher") },
      { name: "Rear Delt Fly", sets: "3×12", muscles: "Rear Delts", video: yt("rear delt fly") },
    ]},
    { day: "Full Body", icon: "Scan", exercises: [
      { name: "Front Squat", sets: "3×8", muscles: "Quads · Core", video: yt("front squat") },
      { name: "Dips", sets: "3×8", muscles: "Chest · Triceps", video: yt("dips") },
      { name: "DB Row", sets: "3×10", muscles: "Back · Biceps", video: yt("dumbbell row") },
      { name: "Arnold Press", sets: "3×10", muscles: "Shoulders", video: yt("arnold press") },
    ]},
    { day: "Arnold C — Legs", icon: "Footprints", exercises: [
      { name: "Squat", sets: "4×6–8", muscles: "Quads · Glutes", video: yt("squat") },
      { name: "Stiff-Leg Deadlift", sets: "4×8", muscles: "Hamstrings", video: yt("stiff leg deadlift") },
      { name: "Leg Press", sets: "3×10", muscles: "Quads", video: yt("leg press") },
      { name: "Bulgarian Split Squat", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("bulgarian split squat") },
      { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
    ]},
  ],
  ppl_x2_6d: [
    { day: "Push A", icon: "Dumbbell", exercises: [
      { name: "Bench Press", sets: "4×6", muscles: "Chest · Triceps", video: yt("bench press") },
      { name: "Overhead Press", sets: "3×8", muscles: "Shoulders", video: yt("overhead press") },
      { name: "Dips", sets: "3×10", muscles: "Chest · Triceps", video: yt("dips") },
      { name: "Triceps Extension", sets: "3×12", muscles: "Triceps", video: yt("triceps pushdown") },
    ]},
    { day: "Pull A", icon: "ArrowLeft", exercises: [
      { name: "Pull-ups", sets: "4×6", muscles: "Lats · Biceps", video: yt("pull up") },
      { name: "Barbell Row", sets: "4×6", muscles: "Back · Biceps", video: yt("barbell row") },
      { name: "Barbell Curl", sets: "3×10", muscles: "Biceps", video: yt("barbell curl") },
      { name: "Face Pull", sets: "3×12", muscles: "Rear Delts", video: yt("face pull") },
    ]},
    { day: "Legs A", icon: "Footprints", exercises: [
      { name: "Squat", sets: "4×6–8", muscles: "Quads · Glutes", video: yt("squat") },
      { name: "Leg Press", sets: "3×10", muscles: "Quads", video: yt("leg press") },
      { name: "Leg Curl", sets: "3×12", muscles: "Hamstrings", video: yt("leg curl") },
      { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
    ]},
    { day: "Push B", icon: "Dumbbell", exercises: [
      { name: "Incline DB Press", sets: "4×6", muscles: "Upper Chest", video: yt("incline dumbbell press") },
      { name: "Arnold Press", sets: "3×8", muscles: "Shoulders", video: yt("arnold press") },
      { name: "Lateral Raise", sets: "3×12", muscles: "Side Delts", video: yt("lateral raise") },
      { name: "Triceps Cable Ext.", sets: "3×12", muscles: "Triceps", video: yt("triceps pushdown") },
    ]},
    { day: "Pull B", icon: "ArrowLeft", exercises: [
      { name: "Seated Cable Row", sets: "4×8", muscles: "Back · Biceps", video: yt("cable row") },
      { name: "DB Row", sets: "3×10", muscles: "Back · Biceps", video: yt("dumbbell row") },
      { name: "Hammer Curl", sets: "3×12", muscles: "Biceps", video: yt("hammer curl") },
      { name: "Face Pull", sets: "3×12", muscles: "Rear Delts", video: yt("face pull") },
    ]},
    { day: "Legs B", icon: "Footprints", exercises: [
      { name: "Front Squat", sets: "3×8", muscles: "Quads · Core", video: yt("front squat") },
      { name: "Hip Thrust", sets: "3×10", muscles: "Glutes", video: yt("hip thrust") },
      { name: "Bulgarian Split Squat", sets: "3×10/leg", muscles: "Quads · Glutes", video: yt("bulgarian split squat") },
      { name: "Calf Raise", sets: "4×15", muscles: "Calves", video: yt("calf raise") },
    ]},
  ],
};

export const programData: Record<number, Program[]> = {
  0: [
    {
      title: "Upper / Lower / Full Body",
      desc: "The most balanced setup for most lifters. Build overall strength and muscle while allowing optimal recovery.",
      days: ["Upper Body", "Lower Body", "Full Body"],
      benefits: [
        "Balanced training for all muscle groups",
        "Ideal for long-term progress and consistency",
        "Perfect for intermediate to advanced lifters",
        "Flexible scheduling and variety",
      ],
      exerciseKey: "upper_lower_full_3d",
    },
    {
      title: "Full Body 2×",
      desc: "Train your entire body twice per week with a streamlined approach. High frequency for maximum growth stimulus.",
      days: ["Full Body A", "Full Body B", "Full Body C"],
      benefits: [
        "Higher training frequency = more growth",
        "Compact & efficient for busy schedules",
        "Great for strength and muscle gain",
        "Proven high-frequency methodology",
      ],
      exerciseKey: "full_body_3x",
    },
  ],
  1: [
    {
      title: "Upper / Lower (2×)",
      desc: "The gold standard 4-day split. Upper and lower body trained twice each week with perfect balance of volume and recovery.",
      days: ["Upper A", "Lower A", "Upper B", "Lower B"],
      benefits: [
        "Each muscle 2× per week",
        "Optimal volume per session",
        "Best hypertrophy split for intermediates",
        "Easy to progress week over week",
      ],
      exerciseKey: "upper_lower_4d",
    },
    {
      title: "Push / Pull / Legs + Full Body",
      desc: "Three targeted sessions plus a full-body day for extra frequency on lagging muscles. Versatile and highly effective.",
      days: ["Push", "Pull", "Legs", "Full Body"],
      benefits: [
        "High specialization + full body stimulus",
        "Targets weak points with bonus session",
        "Great for intermediate-advanced lifters",
        "Flexible programming for any goal",
      ],
      exerciseKey: "ppl_full_4d",
    },
    {
      title: "Arnold Split + Full Body",
      desc: "Classic Arnold Split with an added full-body session for extra frequency and volume.",
      days: ["Chest & Back", "Shoulders & Arms", "Legs", "Full Body"],
      benefits: [
        "Arnold's legendary superset pairing",
        "Maximum upper body volume",
        "Full body day locks in lagging areas",
        "Advanced aesthetic-focused programming",
      ],
      exerciseKey: "arnold_full_4d",
    },
  ],
  2: [
    {
      title: "Push / Pull / Legs + Upper / Lower",
      desc: "Five days of elite programming. Each muscle trained 2–3× per week.",
      days: ["Push", "Pull", "Legs", "Upper Body", "Lower Body"],
      benefits: [
        "Extremely high weekly training volume",
        "Every muscle hit 2–3× per week",
        "Best for advanced intermediate lifters",
        "Science-backed hypertrophy protocol",
      ],
      exerciseKey: "ppl_full_4d",
    },
    {
      title: "Arnold + Upper / Lower",
      desc: "Arnold's classic foundation extended with Upper/Lower sessions for maximum weekly frequency.",
      days: ["Chest & Back", "Shoulders & Arms", "Legs", "Upper", "Lower"],
      benefits: [
        "Arnold split for upper body mass",
        "Upper/Lower for frequency boost",
        "Ideal for aesthetic physique building",
        "High volume with structured recovery",
      ],
      exerciseKey: "arnold_full_4d",
    },
  ],
  3: [
    {
      title: "Push / Pull / Legs × 2",
      desc: "The elite 6-day double PPL. Every muscle group trained twice a week at full volume.",
      days: ["Push A", "Pull A", "Legs A", "Push B", "Pull B", "Legs B"],
      benefits: [
        "Maximum hypertrophy frequency",
        "Each muscle 2× per week at high volume",
        "Industry standard for competitive bodybuilders",
        "Advanced athletes only — elite recovery required",
      ],
      exerciseKey: "ppl_x2_6d",
    },
    {
      title: "Arnold Split × 2",
      desc: "Arnold's legendary 6-day double split — the exact program the GOAT used to build the greatest physique in history.",
      days: ["Chest & Back A", "Shoulders & Arms A", "Legs A", "Chest & Back B", "Shoulders & Arms B", "Legs B"],
      benefits: [
        "Arnold Schwarzenegger's actual split",
        "Massive chest/back superset synergy",
        "Double frequency for arms and shoulders",
        "Legendary aesthetic-focused programming",
      ],
      exerciseKey: "arnold_full_4d",
    },
  ],
};
