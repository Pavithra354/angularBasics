import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FourthLevelComponent } from './fourth-level/fourth-level.component';

@NgModule({
  declarations: [
    AppComponent,
    FourthLevelComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

