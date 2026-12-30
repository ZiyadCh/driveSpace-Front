import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Trip } from '../../models/trip.model';
import { TripService } from '../../services/trip.service';

@Component({
  imports: [DatePipe],
  selector: 'app-list-traject',
  styleUrl: './list-traject.css',
  templateUrl: './list-traject.html',
})
export class ListTraject implements OnInit {
  private tripService = inject(TripService);
  trips = signal<Trip[]>([]);
  loading = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (trips) => {
        this.trips.set(trips);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  statusBadge(status: string): string {
    switch (status) {
      case 'PUBLIE':
        return 'bg-emerald-500/20 text-emerald-300';
      case 'COMPLET':
        return 'bg-amber-500/20 text-amber-300';
      case 'ANNULE':
        return 'bg-red-500/20 text-red-300';
      default:
        return 'bg-gray-600/40 text-gray-300';
    }
  }
}
