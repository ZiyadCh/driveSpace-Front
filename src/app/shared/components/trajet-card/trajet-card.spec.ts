import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrajetCard } from './trajet-card';
import { Trajet } from '../../../core/models/trajet.model';

describe('TrajetCard', () => {
  let component: TrajetCard;
  let fixture: ComponentFixture<TrajetCard>;

  const mockTrajet: Trajet = {
    id: 1,
    conductorId: 1,
    vehicleId: 1,
    departureCity: 'Casablanca',
    arrivalCity: 'Rabat',
    departureTime: '2026-11-20T08:00:00',
    offeredSeats: 3,
    status: 'PUBLIE',
    stopPoints: [],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrajetCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TrajetCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('trajet', mockTrajet);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
