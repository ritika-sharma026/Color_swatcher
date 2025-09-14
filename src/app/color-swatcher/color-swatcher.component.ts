import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-color-swatcher',
  templateUrl: './color-swatcher.component.html',
  styleUrls: ['./color-swatcher.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class ColorSwatcherComponent {
  colors: string[] = ['#FF5733','#33FF57','#3357FF','#F333FF','#33FFF6','#FFC133'];
  currentBackgroundColor = '#ffffff';

  setBackground(color:string){
    this.currentBackgroundColor = color;
  }
  resetBackground(){
    this.currentBackgroundColor = '#ffffff';
  }
}
