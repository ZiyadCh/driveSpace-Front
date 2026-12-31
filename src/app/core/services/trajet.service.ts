import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Trajet } from '../models/trajet.model';

@Injectable({ providedIn: 'root' })
export class TrajetService {
  private http = inject(HttpClient);

  getTrajets(): Observable<Trajet[]> {
    return this.http.get<Trajet[]>(`http://localhost:8081/api/trip`);
  }
}
