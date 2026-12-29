import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListTraject } from './list-traject';

describe('ListTraject', () => {
  let component: ListTraject;
  let fixture: ComponentFixture<ListTraject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTraject],
    }).compileComponents();

    fixture = TestBed.createComponent(ListTraject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
