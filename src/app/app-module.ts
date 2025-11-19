import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Appareil } from './appareil/appareil';
import { FormsModule } from '@angular/forms';
import { Authentif } from './authentif/authentif';
import { Welcome } from './welcome/welcome';
import { Contact } from './contact/contact';
import { provideHttpClient } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';

@NgModule({
  declarations: [
    App,
    Appareil,
    Authentif,
    Welcome,
    Contact
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }