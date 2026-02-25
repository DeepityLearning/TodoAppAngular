import { Component } from '@angular/core';
import { WorkoutService } from '../../services/workout';
import { Workout } from '../../models/workout'; 
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';
import { Router } from '@angular/router';

@Component({
  selector: 'app-workout-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './workout-form.html',
  styleUrl: './workout-form.scss',
})
export class WorkoutForm {

  //definizione struttura del form con validazione
  workoutForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    sets: new FormControl(1, [Validators.required, Validators.min(1)]),
    reps: new FormControl(1, [Validators.required, Validators.min(1)]),
    recoveryTime: new FormControl(30, [Validators.required, Validators.min(0)]),
    comment: new FormControl('', Validators.nullValidator),
    date: new FormControl('', Validators.required)
    });
    
    constructor(
      private workoutService: WorkoutService,
      private router: Router
    ) {}  
    
    onSubmit(): void {
      if (this.workoutForm.valid) {
        //costruisce un nuovo workout con i dati del form
        const newWorkout = {
          ...this.workoutForm.value,
          done: false, //imposta "done" a false per default
          weights: [], //inizializza "weights" come array vuoto
        } as unknown as Workout;
        this.workoutService.createWorkout(newWorkout as any).subscribe({
          next: () => {
            console.log('Workout creato con successo');
            this.router.navigate(['/workouts']); //reindirizza alla lista dei workout dopo la creazione
          }, 
          error: (err) => console.error('Errore durante la creazione del workout:', err)
        });
      } else {

        console.error('Form non valido');
        alert('Per favore, compila tutti i campi correttamente prima di inviare il form.');
    }

    }

    //metodo per annullare  e tornare indietro alla lista dei workout
    onCancel(): void {
      this.router.navigate(['/workouts']);
    }
  }
