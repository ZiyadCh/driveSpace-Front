export interface Vehicule {
  id: number;
  plateNumber: string;
  brand: string;
  model: string;
  color?: string;
  capacity: number;
  conductorId: number;
}
