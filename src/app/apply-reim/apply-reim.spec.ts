import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyReim } from './apply-reim';

describe('ApplyReim', () => {
  let component: ApplyReim;
  let fixture: ComponentFixture<ApplyReim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ApplyReim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApplyReim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
