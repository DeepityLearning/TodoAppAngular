import { Component, OnInit } from '@angular/core';
import { WorkoutService } from '../../services/workout';
import { Workout } from '../../models/workout';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-workout-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './workout-list.html',
  styleUrl: './workout-list.scss',
})
export class WorkoutList implements OnInit {
  workouts: Workout[] = [];

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.workoutService.getWorkouts().subscribe((workouts) => {
      this.workouts = workouts;
    });
  }

  loadWorkouts(): void {
    this.workoutService.getWorkouts().subscribe({
      next: (data) => this.workouts = data,
      error: (err) => console.error('Error fetching workouts:', err)
    });
  }

  toggleDone(workout: Workout): void {
    //crea una copia del workout con lo stato "done" invertito
    const uptadeWorkout: Workout = { ...workout, done: !workout.done };

    this.workoutService.updateWorkout(workout.id, uptadeWorkout).subscribe({
      next: (updated) => {
        //aggiorna la lista dei workout con il workout aggiornato
        this.workoutService.updateWorkout(workout.id, uptadeWorkout).subscribe({
          next: () => workout.done = !workout.done, //aggiorna lo stato del workout nella lista
          error: (err) => console.error('Error updating workout:', err)
        });
      },
      error: (err) => console.error('Error updating workout:', err)
    });
  }

  deleteWorkout(id: string): void {
    if (confirm('Sei sicuro di voler eliminare questo workout?')) {
      this.workoutService.deleteWorkout(id).subscribe({
        next: () => this.workouts = this.workouts.filter(w => w.id !== id), //rimuove il workout dalla lista
        error: (err) => console.error('Errore durante l\'eliminazione del workout:', err)
      });
    }
  }
}