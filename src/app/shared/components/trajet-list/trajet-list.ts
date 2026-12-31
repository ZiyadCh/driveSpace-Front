import { Component, inject, OnInit, signal } from '@angular/core';
import { Trajet } from '../../../core/models/trajet.model';
import { TrajetService } from '../../../core/services/trajet.service';
import { TrajetCard } from '../trajet-card/trajet-card';

@Component({
  selector: 'app-trajet-list',
  imports: [TrajetCard],
  styleUrl: './trajet-list.css',
  templateUrl: './trajet-list.html',
})
export class TrajetList implements OnInit {
  private trajetService = inject(TrajetService);
  trips = signal<Trajet[]>([]);
  error = signal(false);

  ngOnInit(): void {
    this.trajetService.getTrajets().subscribe({
      next: (trips) => {
        this.trips.set(trips);
      },
      error: (err) => {
        console.error(err);
        this.error.set(true);
      },
    });
  }
}
