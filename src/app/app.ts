import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { ListTraject } from './components/list-traject/list-traject';

@Component({
  imports: [RouterOutlet, Header, ListTraject],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('driveSpaceFront');
}
