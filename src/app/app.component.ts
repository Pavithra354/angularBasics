import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
<<<<<<< HEAD
  template: `
    <h1>Main App</h1>
    <app-fourth-level></app-fourth-level>
  `,
  styles: []
})
export class AppComponent { }
=======
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title: string = 'angularBasics';
}
>>>>>>> ae74abfcdc02628a0c9493b1a87db64fd0cad736
