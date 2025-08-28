import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalTeam } from './professional-team';

describe('ProfessionalTeam', () => {
  let component: ProfessionalTeam;
  let fixture: ComponentFixture<ProfessionalTeam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalTeam]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalTeam);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
