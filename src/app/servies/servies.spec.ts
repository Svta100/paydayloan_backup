import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servies } from './servies';

describe('Servies', () => {
  let component: Servies;
  let fixture: ComponentFixture<Servies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Servies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
