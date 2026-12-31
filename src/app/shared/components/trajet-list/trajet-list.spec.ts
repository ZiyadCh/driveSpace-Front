import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TrajetList } from './trajet-list';

describe('TrajetList', () => {
  let component: TrajetList;
  let fixture: ComponentFixture<TrajetList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrajetList],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(TrajetList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
