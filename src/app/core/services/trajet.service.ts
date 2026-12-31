import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Trajet } from '../models/trajet.model';

@Injectable({ providedIn: 'root' })
export class TrajetService {
  private http = inject(HttpClient);

  getTrajets(): Observable<Trajet[]> {
    return this.http.get<Trajet[]>(`${environment.apiUrl}/trip`);
  }
}
