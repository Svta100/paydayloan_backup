import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanApply } from './loan-apply';

describe('LoanApply', () => {
  let component: LoanApply;
  let fixture: ComponentFixture<LoanApply>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanApply]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanApply);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
