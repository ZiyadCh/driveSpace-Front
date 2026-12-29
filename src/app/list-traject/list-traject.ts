import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';


interface Trajet {
  id: number;
  name: string;
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
}

@Component({
  imports: [],
  selector: 'app-list-traject',
  styleUrl: './list-traject.css',
  templateUrl: './list-traject.html',
})


export class ListTraject implements OnInit {
  private http = inject(HttpClient);
  message = signal('');

  ngOnInit(): void {
    this.http.get('http://localhost:8081/api/message', { responseType: 'text' })
      .subscribe({
        next: text => this.message.set(text),
        error: err => console.error(err)
      });
  }
}
