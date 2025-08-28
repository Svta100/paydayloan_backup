import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Serviesloan } from './serviesloan';

describe('Serviesloan', () => {
  let component: Serviesloan;
  let fixture: ComponentFixture<Serviesloan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Serviesloan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Serviesloan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
