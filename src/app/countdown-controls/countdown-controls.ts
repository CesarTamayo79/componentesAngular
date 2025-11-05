// countdown-controls.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-countdown-controls',
  standalone: true,
  imports: [],
  templateUrl: './countdown-controls.html',
  styleUrl: './countdown-controls.scss'
})
export class CountdownControls {

  @Input() isPaused: boolean = true;

  @Output() onTogglePause = new EventEmitter<void>();

  @Output() onReset = new EventEmitter<void>();


  toggle() {
    this.onTogglePause.emit();
  }

  reset() {
    this.onReset.emit();
  }
}