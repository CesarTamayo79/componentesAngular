import { Component } from '@angular/core';
import { ProgessBar } from "./progess-bar/progess-bar";
import { Countdown } from './countdown/countdown';
import { FormsModule } from '@angular/forms';
import { CountdownControls } from './countdown-controls/countdown-controls';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProgessBar, Countdown, FormsModule, CountdownControls],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  counterProgress: number = 0;
  totalCountdown: number = 15;

  updateProgress($event: number) {
    this.counterProgress = (this.totalCountdown - $event) / this.totalCountdown * 100;
  }

  countdownFinished() {
    console.log("El conteo finalizó desde el componente APP");
  }
}