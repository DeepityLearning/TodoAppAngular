import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
standalone: true,
template: `
    <div class="app-layout">
      <header>
        <h1>Gym Tracker</h1>
      </header>
      
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-layout { max-width: 800px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
    header { text-align: center; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 20px; }
  `]
})
export class AppComponent {}

