export type Exercise = {
  id: string;
  name: string;
  equipment: string;
  muscle: string;
  sets: number;
  reps: string;
  defaultWeight: number;
  note: string;
};

export type WorkoutDay = {
  id: "A" | "B" | "C";
  title: string;
  focus: string;
  minutes: number;
  exercises: Exercise[];
};

export const workoutDays: WorkoutDay[] = [
  {
    id: "A",
    title: "Full Body A",
    focus: "Chest · Back · Legs · Core",
    minutes: 42,
    exercises: [
      { id: "a1", name: "Treadmill Warm-up", equipment: "Treadmill", muscle: "Cardio", sets: 1, reps: "5 min", defaultWeight: 0, note: "Easy pace, then one brisk minute." },
      { id: "a2", name: "Smith Machine Squat", equipment: "Smith Machine", muscle: "Legs", sets: 3, reps: "10", defaultWeight: 10, note: "Keep feet slightly forward and control the descent." },
      { id: "a3", name: "Bench Press", equipment: "Bench + Bar", muscle: "Chest", sets: 3, reps: "10", defaultWeight: 10, note: "Start very light. Keep shoulder blades stable." },
      { id: "a4", name: "Lat Pulldown", equipment: "Cable Machine", muscle: "Back", sets: 3, reps: "10", defaultWeight: 15, note: "Pull to upper chest without swinging." },
      { id: "a5", name: "Seated Cable Row", equipment: "Cable Machine", muscle: "Back", sets: 2, reps: "12", defaultWeight: 15, note: "Neutral spine and elbows close to body." },
      { id: "a6", name: "Plank", equipment: "Mat", muscle: "Core", sets: 2, reps: "25 sec", defaultWeight: 0, note: "Breathe normally and keep body straight." }
    ]
  },
  {
    id: "B",
    title: "Full Body B",
    focus: "Legs · Push · Pull · Core",
    minutes: 40,
    exercises: [
      { id: "b1", name: "Elliptical Warm-up", equipment: "Elliptical", muscle: "Cardio", sets: 1, reps: "5 min", defaultWeight: 0, note: "Comfortable pace." },
      { id: "b2", name: "Goblet Squat", equipment: "Dumbbell", muscle: "Legs", sets: 3, reps: "10", defaultWeight: 6, note: "Hold one dumbbell close to your chest." },
      { id: "b3", name: "Incline Dumbbell Press", equipment: "Bench + Dumbbells", muscle: "Upper Chest", sets: 3, reps: "10", defaultWeight: 5, note: "Use a low incline and controlled reps." },
      { id: "b4", name: "Close-grip Lat Pulldown", equipment: "Cable Machine", muscle: "Back", sets: 3, reps: "10", defaultWeight: 15, note: "Do not lean back too far." },
      { id: "b5", name: "Cable Face Pull", equipment: "Cable Machine", muscle: "Rear Shoulders", sets: 2, reps: "12", defaultWeight: 7.5, note: "Pull rope toward face with elbows high." },
      { id: "b6", name: "Back Extension", equipment: "Back Extension Bench", muscle: "Lower Back", sets: 2, reps: "10", defaultWeight: 0, note: "Stop at a neutral spine; do not overextend." }
    ]
  },
  {
    id: "C",
    title: "Full Body C",
    focus: "Posterior Chain · Arms · Cardio",
    minutes: 45,
    exercises: [
      { id: "c1", name: "Exercise Bike Warm-up", equipment: "Bike", muscle: "Cardio", sets: 1, reps: "5 min", defaultWeight: 0, note: "Easy resistance." },
      { id: "c2", name: "Smith Romanian Deadlift", equipment: "Smith Machine", muscle: "Hamstrings", sets: 3, reps: "10", defaultWeight: 10, note: "Push hips back and keep the bar close." },
      { id: "c3", name: "Cable Chest Press", equipment: "Cable Machine", muscle: "Chest", sets: 3, reps: "10", defaultWeight: 10, note: "Smooth pressing motion." },
      { id: "c4", name: "One-arm Dumbbell Row", equipment: "Bench + Dumbbell", muscle: "Back", sets: 3, reps: "10 each", defaultWeight: 6, note: "Support yourself on the bench." },
      { id: "c5", name: "Dumbbell Curl", equipment: "Dumbbells", muscle: "Biceps", sets: 2, reps: "12", defaultWeight: 4, note: "Keep elbows fixed." },
      { id: "c6", name: "Cable Triceps Pushdown", equipment: "Cable Machine", muscle: "Triceps", sets: 2, reps: "12", defaultWeight: 7.5, note: "Keep upper arms still." },
      { id: "c7", name: "Easy Cardio Finish", equipment: "Treadmill / Bike", muscle: "Cardio", sets: 1, reps: "6 min", defaultWeight: 0, note: "Easy pace to cool down." }
    ]
  }
];

export const weekPlan = [
  { day: "MON", label: "Full Body A", type: "workout", id: "A" },
  { day: "TUE", label: "20 min Light Cardio", type: "cardio", id: "" },
  { day: "WED", label: "Full Body B", type: "workout", id: "B" },
  { day: "THU", label: "Rest + Stretch", type: "rest", id: "" },
  { day: "FRI", label: "Full Body C", type: "workout", id: "C" },
  { day: "SAT", label: "Optional Cardio", type: "cardio", id: "" },
  { day: "SUN", label: "Complete Rest", type: "rest", id: "" }
] as const;
