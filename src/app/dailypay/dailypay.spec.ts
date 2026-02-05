import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dailypay } from './dailypay';

describe('Dailypay', () => {
  let component: Dailypay;
  let fixture: ComponentFixture<Dailypay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dailypay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dailypay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
