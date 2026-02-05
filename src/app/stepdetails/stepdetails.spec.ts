import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Stepdetails } from './stepdetails';

describe('Stepdetails', () => {
  let component: Stepdetails;
  let fixture: ComponentFixture<Stepdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stepdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Stepdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
