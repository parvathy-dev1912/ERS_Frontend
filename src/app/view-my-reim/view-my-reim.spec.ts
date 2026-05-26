import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMyReim } from './view-my-reim';

describe('ViewMyReim', () => {
  let component: ViewMyReim;
  let fixture: ComponentFixture<ViewMyReim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewMyReim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewMyReim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
