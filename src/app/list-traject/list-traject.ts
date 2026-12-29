import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Fetch } from '../fetch';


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
  private fetch = inject(Fetch);
  message = signal('');

  ngOnInit(): void {
    this.fetch.getMessage()
      .subscribe({
        next: text => this.message.set(text),
        error: err => console.error(err)
      })
  }
}
