import panoramaExercises from './01-panorama-exercises'
import type { Topic } from '@/types/content'

// A DRAFT module, kept separate on purpose.
//
// The exercises below rework questions the panorama checkpoint already asks
// as multiple choice. They live here rather than inside that module so the
// format can be judged on its own before anything is merged: if it works,
// these topics move next to the quiz they came from and this module goes
// away; if it does not, deleting this folder costs nothing.
export const topics: Topic[] = [
  panoramaExercises,
]
