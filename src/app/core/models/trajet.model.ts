import { PointArret } from './point-arret.model';

export interface Trajet {
  id: number;
  conductor: string;
  vehicle: string;
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
  offeredSeats: number;
  status: string;
  stopPoints: PointArret[];
}
