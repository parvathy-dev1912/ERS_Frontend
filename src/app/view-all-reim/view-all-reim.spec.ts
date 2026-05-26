import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllReim } from './view-all-reim';

describe('ViewAllReim', () => {
  let component: ViewAllReim;
  let fixture: ComponentFixture<ViewAllReim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewAllReim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllReim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
