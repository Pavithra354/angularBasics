import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
<<<<<<< HEAD

import { AppComponent } from './app.component';
import { FourthLevelComponent } from './fourth-level/fourth-level.component';
=======
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ThirdLevelComponent } from './third-level/third-level.component';
>>>>>>> ae74abfcdc02628a0c9493b1a87db64fd0cad736

@NgModule({
  declarations: [
    AppComponent,
<<<<<<< HEAD
    FourthLevelComponent
  ],
  imports: [
    BrowserModule
=======
    ThirdLevelComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
>>>>>>> ae74abfcdc02628a0c9493b1a87db64fd0cad736
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
<<<<<<< HEAD

=======
>>>>>>> ae74abfcdc02628a0c9493b1a87db64fd0cad736
