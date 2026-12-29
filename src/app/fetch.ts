import { inject, Service, signal, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Fetch {
  private http = inject(HttpClient);

  getMessage() {
    return this.http.get('http://localhost:8081/api/message', { responseType: 'text' });
  }
}
