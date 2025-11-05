import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progess-bar',
  imports: [],
  templateUrl: './progess-bar.html',
  styleUrl: './progess-bar.scss',
})
export class ProgessBar {
  @Input() progress: number = 0;
}
