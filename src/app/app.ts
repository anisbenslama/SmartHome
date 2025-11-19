import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('AngularProject');

  appareilList = [
    { name: 'Machine à laver', status: 'Éteint' },
    { name: 'TV', status: 'Allumé' },
    { name: 'Climatiseur', status: 'Éteint' }
  ];
}
