import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColorSwatcherComponent } from './color-swatcher/color-swatcher.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ColorSwatcherComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'Color Swatcher Demo';
}
