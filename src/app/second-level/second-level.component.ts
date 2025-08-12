import { Component } from '@angular/core';

@Component({
  selector: 'app-second-level',
  templateUrl: './second-level.component.html',
  styleUrls: ['./second-level.component.css']
})
export class SecondLevelComponent {
  isStatus = false;
  divColor = 'yellow';
  divfontSize = '30px';
  divText = 'This is a second level component';

  changePara() {
    setTimeout(() => {
      this.isStatus = !this.isStatus;
    }, 5000);
  }

  changeColor() {
    this.divColor = 'red';
  }

  resetColor() {
    this.divColor = 'yellow';
  }

  otherColor() {
    this.divColor = 'blue';
  }
}