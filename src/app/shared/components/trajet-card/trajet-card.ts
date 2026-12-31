import { DatePipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { Trajet } from '../../../core/models/trajet.model';

@Component({
  selector: 'app-trajet-card',
  imports: [DatePipe],
  styleUrl: './trajet-card.css',
  templateUrl: './trajet-card.html',
})
export class TrajetCard {
  trajet = input.required<Trajet>();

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

  detailOn = signal(false);

  toggleDetails(): void {
    this.detailOn.update(d => !d);
  }

}
