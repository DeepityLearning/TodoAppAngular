import { Routes } from '@angular/router';
import { WorkoutList } from './components/workout-list/workout-list';
import { WorkoutForm } from './components/workout-form/workout-form';

export const routes: Routes = [
  { path: '', redirectTo: '/workouts', pathMatch: 'full' },
  { path: 'workouts', component: WorkoutList },
  { path: 'workouts/new', component: WorkoutForm },
];