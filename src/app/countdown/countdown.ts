// countdown.ts
import { Component, EventEmitter, Input, OnInit, Output, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-countdown',
  imports: [],
  standalone: true, // Asumiendo standalone
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown implements OnInit, OnDestroy, OnChanges {
  @Input() init: number = 0;

  @Output() onDecrease = new EventEmitter<number>();
  @Output() onComplete = new EventEmitter<void>();

  public counter: number = 0;
  public isPaused: boolean = true; // Iniciar pausado

  private countdownTimerRef: number | null = null;

  ngOnInit(): void {
    // Solo establece el valor, no inicia el conteo
    this.counter = this.init || 0;
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Si el valor de 'init' cambia DESPUÉS de la primera vez
    if (changes['init'] && !changes['init'].firstChange) {
      console.log("valor de init cambio a: ", changes['init'].currentValue);
      // Resetea y pausa el contador
      this.clearTimeOutRef();
      this.isPaused = true;
      this.counter = changes['init'].currentValue;
      // Emite el cambio para que la barra de progreso se reinicie a 0%
      this.onDecrease.emit(this.counter);
    }
  }

  ngOnDestroy(): void {
    this.clearTimeOutRef();
  }

  // Este método ahora es "REINICIAR"
  public startCountdown() {
    this.clearTimeOutRef();
    this.isPaused = false; // Forzar a estado "corriendo"
    if (this.init && this.init > 0) {
      this.counter = this.init;
      // Emitir el valor inicial para que la barra se ponga en 0%
      this.onDecrease.emit(this.counter);
      this.doCountdown();
    }
  }

  // NUEVO MÉTODO: para el botón Iniciar/Pausar
  public togglePause() {
    this.isPaused = !this.isPaused;

    if (!this.isPaused && this.counter > 0) {
      // Si acabamos de QUITAR la pausa, continuamos
      this.doCountdown();
    }
  }

  doCountdown() {
    this.countdownTimerRef = setTimeout(() => {
      this.counter = this.counter - 1;
      this.processCountdown();
    }, 1000);
  }

  private clearTimeOutRef() {
    if (this.countdownTimerRef) {
      clearTimeout(this.countdownTimerRef);
      this.countdownTimerRef = null;
    }
  }

  processCountdown() {
    this.onDecrease.emit(this.counter);
    console.log("La cuenta va en:", this.counter);
    if (this.counter == 0) {
      this.onComplete.emit();
      console.log("****Fin del conteo****");
      this.isPaused = true; // Queda pausado al terminar
      this.clearTimeOutRef();
    } else {
      // Solo continuar el bucle si NO estamos en pausa
      if (!this.isPaused) {
        this.doCountdown();
      }
    }
  }
}