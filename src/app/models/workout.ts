export interface Workout {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weights: number[];
  recoveryTime: number; // in seconds
  comment: string;
  done: boolean;
  date: string; // ISO date string

}
