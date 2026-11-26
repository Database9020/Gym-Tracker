// ============================================================================
//  EXERCISE LIST  —  edit this file to add, remove or reorder exercises.
// ============================================================================
//
//  - Each body part maps to a list of exercise names, shown in this order.
//  - Your logged history is stored by exercise NAME, so:
//      * Adding or removing an exercise here never deletes any history.
//      * Removing one just hides it; add it back and its history reappears.
//      * Renaming one starts a fresh history under the new name (the old
//        entries stay in the database under the old name).
//  - Each exercise shows SETS_PER_EXERCISE set rows by default. To give one
//    exercise a different number, write it as { name: '...', sets: 3 }.
//
// ============================================================================

export const SETS_PER_EXERCISE = 4;

export const EXERCISES = {
  Arms: [
    'Bicep Curl Machine',
    'Tricep Curl Machine',
    'Cable Bar Curl',
    'Cable Tricep Pullbacks',
  ],
  Chest: [
    'Incline Bench Press Machine',
    'Flat Bench Press Machine',
    'Cable Fly',
    'Pec Deck',
  ],
  Back: [
    'Bent Over Barbell Row',
    'Deadlift',
    'Seated Cable Row',
    'Lat Pulldown',
  ],
  Shoulders: [
    'Shoulder Press Machine',
    'Standing Lateral Raise Machine',
    { name: 'Front Plate Raises', sets: 3 },
    'Shrugs',
  ],
  Legs: [
    'Leg Press Machine',
    'Leg Curl Machine',
    'Leg Extension Machine',
    'Calf Raises',
  ],
};

export const BODY_PARTS = Object.keys(EXERCISES);

// [{ name, sets }] for a body part, with the default set count filled in.
export function exercisesFor(bodyPart) {
  return (EXERCISES[bodyPart] ?? []).map((e) =>
    typeof e === 'string' ? { name: e, sets: SETS_PER_EXERCISE } : { sets: SETS_PER_EXERCISE, ...e },
  );
}
